from django.db import models


class Todo(models.Model):
    title = models.CharField(max_length=255, verbose_name="Titre")
    description = models.TextField(blank=True, default="", verbose_name="Description")
    completed = models.BooleanField(default=False, verbose_name="Terminée")
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Créée le")
    updated_at = models.DateTimeField(auto_now=True, verbose_name="Modifiée le")

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Tâche"
        verbose_name_plural = "Tâches"

    def __str__(self):
        return self.title
