import { app, BrowserWindow, dialog } from "electron";
import * as path from "path";
import { spawn, type ChildProcess } from "child_process";
import * as http from "http";

let mainWindow: BrowserWindow | null = null;
let djangoProcess: ChildProcess | null = null;

const isDev = !app.isPackaged;
const DEV_FRONTEND_URL = "http://localhost:5173";
const DEV_BACKEND_URL = "http://localhost:8000";

function getBackendDir(): string {
  if (isDev) {
    return path.join(__dirname, "..", "backend");
  }
  return path.join(process.resourcesPath, "backend");
}

function getFrontendDir(): string {
  if (isDev) {
    return path.join(__dirname, "..", "frontend", "dist");
  }
  return path.join(process.resourcesPath, "frontend");
}

function startDjangoBackend(): void {
  const backendDir = getBackendDir();
  const pythonBin = isDev
    ? path.join(backendDir, "venv", "bin", "python")
    : path.join(process.resourcesPath, "python", "python");

  djangoProcess = spawn(pythonBin, ["manage.py", "runserver", "8000"], {
    cwd: backendDir,
    stdio: ["ignore", "pipe", "pipe"],
    env: { ...process.env, DJANGO_PORT: "8000" },
  });

  djangoProcess.stdout?.on("data", (data: Buffer) => {
    console.log(`[Django] ${data.toString().trim()}`);
  });

  djangoProcess.stderr?.on("data", (data: Buffer) => {
    console.error(`[Django] ${data.toString().trim()}`);
  });

  djangoProcess.on("error", (err: Error) => {
    console.error("Failed to start Django:", err.message);
  });

  djangoProcess.on("exit", (code: number | null) => {
    console.log(`Django process exited with code ${code}`);
    djangoProcess = null;
  });
}

function createWindow(): void {
  mainWindow = new BrowserWindow({
    width: 1024,
    height: 768,
    minWidth: 640,
    minHeight: 480,
    title: "To-Do Desktop",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
    show: false,
  });

  mainWindow.maximize();

  mainWindow.once("ready-to-show", () => {
    mainWindow?.show();
  });

  const frontendIndex = path.join(getFrontendDir(), "index.html");
  mainWindow.loadFile(frontendIndex);

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

function cleanup(): void {
  if (djangoProcess) {
    djangoProcess.kill("SIGTERM");
    djangoProcess = null;
  }
}

function waitForBackend(url: string, retries = 30, interval = 1000): Promise<void> {
  return new Promise((resolve, reject) => {
    const attempt = (remaining: number) => {
      http.get(url, (res) => {
        res.resume();
        resolve();
      }).on("error", () => {
        if (remaining <= 0) {
          reject(new Error(`Backend not reachable at ${url}`));
          return;
        }
        setTimeout(() => attempt(remaining - 1), interval);
      });
    };
    attempt(retries);
  });
}

app.whenReady().then(async () => {
  startDjangoBackend();
  try {
    await waitForBackend(DEV_BACKEND_URL, 30, 1000);
  } catch (e) {
    console.error("Django backend did not start in time:", e);
  }
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  cleanup();
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("before-quit", () => {
  cleanup();
});

process.on("uncaughtException", (error: Error) => {
  console.error("Uncaught exception:", error);
  dialog.showErrorBox(
    "Erreur inattendue",
    `Une erreur inattendue est survenue :\n${error.message}`,
  );
});
