INTEGRATION_TARGETS = [
    "Workday",
    "BambooHR",
    "Greenhouse",
    "LinkedIn",
    "Indeed",
]


def integration_health() -> list[dict]:
    return [
        {"name": name, "status": "mock-connected", "last_sync": "2026-02-28T09:00:00Z"}
        for name in INTEGRATION_TARGETS
    ]
