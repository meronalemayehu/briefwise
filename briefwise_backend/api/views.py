# Create your views here.
from rest_framework import viewsets
from .models import Document, ActionItem
from .serializers import DocumentSerializer, ActionItemSerializer
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .services import extract_action_items


class DocumentViewSet(viewsets.ModelViewSet):
    queryset = Document.objects.all().order_by("-created_at")
    serializer_class = DocumentSerializer


class ActionItemViewSet(viewsets.ModelViewSet):
    queryset = ActionItem.objects.all().order_by("-created_at")
    serializer_class = ActionItemSerializer

@api_view(["POST"])
def extract_actions(request):

    title = request.data.get("title")
    source_type = request.data.get("source_type")
    raw_text = request.data.get("raw_text")

    if not raw_text:
        return Response(
            {"error": "raw_text is required"},
            status=400
        )

    document = Document.objects.create(
        title=title or "Untitled Document",
        source_type=source_type or "",
        raw_text=raw_text,
    )

    extracted_items = extract_action_items(raw_text)

    created_items = []

    for item in extracted_items:
        action_item = ActionItem.objects.create(
            document=document,
            task=item["task"],
            owner=item["owner"],
            priority=item["priority"],
            status=item["status"],
            due_date=item["due_date"],
        )

        created_items.append(ActionItemSerializer(action_item).data)

    return Response({
        "document_id": document.id,
        "action_items": created_items,
    })