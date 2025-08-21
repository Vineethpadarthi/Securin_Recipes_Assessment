import math
from typing import Optional, Tuple


OPS = ["<=", ">=", "<", ">", "="]


def to_int_or_none(v) -> Optional[int]:
    try:
        if v is None:
            return None
        if isinstance(v, int):
            return v
        if isinstance(v, float):
            if math.isnan(v):
                return None
            return int(v)
        if isinstance(v, str):
            if v.strip().lower() == "nan":
                return None
            return int(float(v))
    except Exception:
        return None
    return None


def to_float_or_none(v) -> Optional[float]:
    try:
        if v is None:
            return None
        if isinstance(v, (int, float)):
            if isinstance(v, float) and math.isnan(v):
                return None
            return float(v)
        if isinstance(v, str):
            if v.strip().lower() == "nan":
                return None
            return float(v)
    except Exception:
        return None
    return None


# Parse strings like ">=4.5", "<=400", "300", "=120"
# Returns (op, value) where op in OPS; default op is '='


def parse_op_value(raw: Optional[str]) -> Optional[Tuple[str, float]]:
    if not raw:
        return None
    r = raw.strip().replace(" ", "")
    for op in OPS:
        if r.startswith(op):
            try:
                return op, float(r[len(op):])
            except ValueError:
                return None
    # default '='
    try:
        return "=", float(r)
    except ValueError:
        return None