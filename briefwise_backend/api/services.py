import re


def extract_due_date(line):
    patterns = [
        r"\bby\s+([A-Z][a-z]+day)\b",
        r"\bbefore\s+([A-Z][a-z]+day)\b",
        r"\bby\s+(tomorrow)\b",
        r"\bby\s+(end of day)\b",
        r"\bby\s+(EOD)\b",
        r"\bnext\s+week\b",
        r"\btomorrow\b",
        r"\bfriday\b",
        r"\bmonday\b",
        r"\btuesday\b",
        r"\bwednesday\b",
        r"\bthursday\b",
        r"\bsaturday\b",
        r"\bsunday\b",
        r"\bnext\s+([A-Z][a-z]+day)\b",
        r"\bby next\s+([A-Z][a-z]+day)\b",
    ]

    for pattern in patterns:
        match = re.search(pattern, line, re.IGNORECASE)
        if match:
            if match.groups():
                return match.group(1)
            return match.group(0)

    return ""


def determine_priority(line):
    lowered = line.lower()

    high_keywords = [
        "urgent",
        "immediately",
        "asap",
        "critical",
        "priority",
        "blocker",
        "today",
        "eod",
        "important",
    ]

    low_keywords = [
        "when possible",
        "eventually",
        "take your time",
        "optional",
        "low priority",
        "no rush",
        "whenever",
    ]

    if any(keyword in lowered for keyword in high_keywords):
        return "High"

    if any(keyword in lowered for keyword in low_keywords):
        return "Low"

    return "Medium"


def extract_owner(line):
    owner_match = re.match(r"^([A-Z][a-z]+)", line)

    if owner_match:
        return owner_match.group(1)

    return ""


def extract_action_items(raw_text):
    action_items = []
    lines = raw_text.splitlines()

    action_keywords = [
        "will",
        "needs to",
        "should",
        "must",
        "follow up",
        "complete",
        "send",
        "review",
        "update",
        "schedule",
        "prepare",
        "finalize",
        "confirm",
        "call",
        "email",
    ]

    for line in lines:
        line = line.strip()

        if not line:
            continue

        lowered = line.lower()

        if any(keyword in lowered for keyword in action_keywords):
            action_items.append({
                "task": line,
                "owner": extract_owner(line),
                "priority": determine_priority(line),
                "status": "Not Started",
                "due_date": extract_due_date(line),
            })

    return action_items