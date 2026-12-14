#include <ntddk.h>

DRIVER_INITIALIZE DriverEntry;
static DRIVER_UNLOAD ProcessEventsUnload;

static VOID OnProcessEvent(
    _Inout_ PEPROCESS Process,
    _In_ HANDLE ProcessId,
    _Inout_opt_ PPS_CREATE_NOTIFY_INFO CreateInfo)
{
    UNREFERENCED_PARAMETER(Process);

    DbgPrintEx(DPFLTR_IHVDRIVER_ID, DPFLTR_INFO_LEVEL,
               "ProcessEvents: %s pid=%Iu\n",
               CreateInfo != NULL ? "create" : "exit", (ULONG_PTR)ProcessId);
}

_Use_decl_annotations_
static VOID ProcessEventsUnload(PDRIVER_OBJECT DriverObject)
{
    NTSTATUS status;
    UNREFERENCED_PARAMETER(DriverObject);

    /* Removal waits for in-flight callbacks before the driver image unloads. */
    status = PsSetCreateProcessNotifyRoutineEx(OnProcessEvent, TRUE);
    if (!NT_SUCCESS(status)) {
        DbgPrintEx(DPFLTR_IHVDRIVER_ID, DPFLTR_ERROR_LEVEL,
                   "ProcessEvents: callback removal failed: 0x%08lX\n",
                   (ULONG)status);
    }
}

_Use_decl_annotations_
NTSTATUS DriverEntry(PDRIVER_OBJECT DriverObject, PUNICODE_STRING RegistryPath)
{
    NTSTATUS status;
    UNREFERENCED_PARAMETER(RegistryPath);

    status = PsSetCreateProcessNotifyRoutineEx(OnProcessEvent, FALSE);
    if (NT_SUCCESS(status)) {
        DriverObject->DriverUnload = ProcessEventsUnload;
    }
    return status;
}
