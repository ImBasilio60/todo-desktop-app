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

function runDjango(args: string[], env: NodeJS.ProcessEnv): Promise<void> {
  const backendDir = getBackendDir();
  const pythonBin = path.join(backendDir, "venv", "bin", "python");
  return new Promise((resolve, reject) => {
    const proc = spawn(pythonBin, args, {
      cwd: backendDir,
      stdio: ["ignore", "pipe", "pipe"],
      env,
    });
    proc.on("error", reject);
    proc.on("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`exit code ${code}`));
    });
    proc.stdout?.on("data", (d: Buffer) => console.log(`[Django] ${d.toString().trim()}`));
    proc.stderr?.on("data", (d: Buffer) => console.error(`[Django] ${d.toString().trim()}`));
  });
}

async function startDjangoBackend(): Promise<void> {
  const env: NodeJS.ProcessEnv = {
    ...process.env,
    DJANGO_PORT: "8000",
    DJANGO_DATA_DIR: app.getPath("userData"),
    DJANGO_DEBUG: "False",
    DJANGO_SECRET_KEY: process.env.DJANGO_SECRET_KEY || "todo-desktop-prod-key",
    DJANGO_ALLOWED_HOSTS: "localhost,127.0.0.1",
    DJANGO_CORS_ORIGINS: "http://localhost:5173,http://localhost:8000,file://",
  };

  try {
    await runDjango(["manage.py", "migrate", "--noinput"], env);
  } catch (e) {
    console.error("Migration failed:", e);
  }

  const backendDir = getBackendDir();
  const pythonBin = path.join(backendDir, "venv", "bin", "python");
  djangoProcess = spawn(pythonBin, ["manage.py", "runserver", "8000"], {
    cwd: backendDir,
    stdio: ["ignore", "pipe", "pipe"],
    env,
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
  await startDjangoBackend();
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
