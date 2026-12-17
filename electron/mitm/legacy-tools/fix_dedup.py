src = open(r"C:\mitmproxy-ca\devin_rewrite.py", encoding="utf8").read()
# find the first INJECTION block end: the line "## Destructive Operations\"\n)"
first = src.index("INJECTION =")
first_end = src.index("## Destructive Operations", first)
first_end = src.index("\n)", first_end) + 2  # include the closing ")" line

# anything between first_end and the next top-level statement must go.
# the next statement is a def or top-level code (find first line not starting
# with whitespace/comment after first_end).
rest = src[first_end:]
# find start of next top-level statement
import re
m = re.search(r"\n(def |@|# |[A-Za-z_][A-Za-z0-9_]* *=|if __name__)", rest)
if m:
    keep = src[:first_end] + rest[m.start() + 1:]
else:
    keep = src[:first_end]
open(r"C:\mitmproxy-ca\devin_rewrite.py", "w", encoding="utf8").write(keep)
print("ok")
