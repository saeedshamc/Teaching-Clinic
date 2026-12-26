"""Pagination (offset & cursor), filtering, and sorting for REST APIs."""
import base64, json
from urllib.parse import parse_qs

# ---------- Offset Pagination ----------

def paginate_offset(items, page=1, per_page=20):
    """Offset-based pagination. Returns (page_items, meta)."""
    page = max(1, int(page))
    per_page = min(100, max(1, int(per_page)))
    total = len(items)
    total_pages = max(1, (total + per_page - 1) // per_page)
    page = min(page, total_pages)
    start = (page - 1) * per_page
    end = start + per_page
    return items[start:end], {
        "page": page, "per_page": per_page, "total": total,
        "total_pages": total_pages, "has_next": page < total_pages,
        "has_prev": page > 1,
    }

# ---------- Cursor Pagination ----------

def encode_cursor(item, sort_field="id"):
    """Encode cursor from item."""
    payload = json.dumps({"v": item[sort_field], "t": item.get("_ts", 0)}).encode()
    return base64.urlsafe_b64encode(payload).decode().rstrip("=")

def decode_cursor(cursor):
    try:
        padded = cursor + "=" * (-len(cursor) % 4)
        return json.loads(base64.urlsafe_b64decode(padded.encode()))
    except Exception:
        return None

def paginate_cursor(items, cursor=None, per_page=20, sort_field="id"):
    """Cursor-based pagination — stable under concurrent inserts."""
    items = sorted(items, key=lambda x: (x.get(sort_field, 0), x.get("_ts", 0)))
    if cursor:
        decoded = decode_cursor(cursor)
        if not decoded: return items[:per_page], None
        last_val, last_ts = decoded["v"], decoded["t"]
        items = [i for i in items if (i.get(sort_field,0), i.get("_ts",0)) > (last_val, last_ts)]
    page_items = items[:per_page]
    next_cursor = None
    if len(items) > per_page and page_items:
        next_cursor = encode_cursor(page_items[-1], sort_field)
    return page_items, next_cursor

# ---------- Filtering ----------

def apply_filters(items, query_params, allowed_filters):
    """Apply filters from query params with whitelist."""
    qs = parse_qs(query_params) if isinstance(query_params, str) else query_params
    result = items
    for field, ops in allowed_filters.items():
        if field not in qs: continue
        raw = qs[field]
        val = raw[0] if isinstance(raw, list) else raw
        try: num = int(val)
        except (ValueError, TypeError): num = val
        # support field__op syntax: age__gte, name__contains
        base, op = (field.split("__") + ["eq"])[:2] if "__" in field else (field, "eq")
        if op == "eq":
            result = [i for i in result if str(i.get(base)) == str(val)]
        elif op == "gte":
            result = [i for i in result if i.get(base, 0) >= num]
        elif op == "lte":
            result = [i for i in result if i.get(base, 0) <= num]
        elif op == "contains":
            result = [i for i in result if val.lower() in str(i.get(base, "")).lower()]
    return result

# ---------- Sorting ----------

def apply_sorting(items, sort_param, allowed_fields):
    """Sort by ?sort=field or ?sort=-field (desc). Whitelist fields."""
    if not sort_param: return items
    field = sort_param.lstrip("-")
    desc = sort_param.startswith("-")
    if field not in allowed_fields: return items  # ignore invalid
    return sorted(items, key=lambda x: str(x.get(field, "")), reverse=desc)
