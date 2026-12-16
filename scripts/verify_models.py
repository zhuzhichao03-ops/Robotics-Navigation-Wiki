"""Manual live probes. Do not print request values, responses or exception messages."""
import json
import os
from urllib.error import HTTPError
from model_client import SERVICES, credentials, chat


def probe(provider, key):
    if not key:
        return "missing"
    try:
        _, usage = chat(provider, key, "提取方法与输入，每项不超过十个汉字。",
                        "[1] The navigation policy uses RGB images to predict waypoints.", True)
        tokens = usage.get("total_tokens")
        return "OK structured" + (f" tokens={tokens}" if type(tokens) is int else "")
    except HTTPError as error:
        category = ""
        try:
            text = error.read(8192).decode().lower()
            for word in ("insufficient","balance","quota","invalid_api_key","model_not_found",
                         "invalid model","region","permission","accessdenied","rate limit","authentication"):
                if word in text:
                    category = " " + word
                    break
        except Exception:
            pass
        return f"HTTP {error.code}" + category
    except (ValueError, KeyError, IndexError):
        return "invalid response or evidence"
    except Exception as error:
        return type(error).__name__


def main():
    env = os.environ
    single = credentials({"API_KEY":env.get("API_KEY","")})
    print("PROBE mode", "off" if env.get("RESEARCH_MODELS")=="off" else "enabled",
          "routing", ",".join(credentials(env)) or "local")
    results = {}
    checks = [(name, provider, env.get(name,"").strip())
              for provider,(name,_,_) in SERVICES.items()]
    if single:
        checks.append(("API_KEY", *next(iter(single.items()))))
    elif env.get("API_KEY"):
        print("PROBE API_KEY invalid prefix; ignored")
    passed = bool(single) or not env.get("API_KEY")
    for name,provider,key in checks:
        pair = (provider,key)
        reused = pair in results
        if not reused:
            results[pair] = probe(provider,key)
        result = results[pair]
        print("PROBE",name,provider,result,"shared request" if reused else "",flush=True)
        if key and not result.startswith("OK"):
            passed = False
    return passed and bool(credentials(env))


if __name__ == "__main__":
    raise SystemExit(0 if main() else 1)
