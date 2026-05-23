from django.contrib import admin
from .models import Document, ActionItem


@admin.register(Document)
class DocumentAdmin(admin.ModelAdmin):
    list_display = ("id", "title", "source_type", "created_at")
    search_fields = ("title", "raw_text")


@admin.register(ActionItem)
class ActionItemAdmin(admin.ModelAdmin):
    list_display = ("id", "task", "owner", "priority", "status", "due_date")
    list_filter = ("priority", "status")
    search_fields = ("task", "owner")