# Windows Task Scheduler entry for the SiteBlitz Job Radar.
# Without -Register it only prints what it would create (nothing changes on the PC).
#
#   powershell -NoProfile -ExecutionPolicy Bypass -File bots\job-radar\task\install-task.ps1            # show the plan
#   powershell -NoProfile -ExecutionPolicy Bypass -File bots\job-radar\task\install-task.ps1 -Register  # create it
#   powershell -NoProfile -ExecutionPolicy Bypass -File bots\job-radar\task\install-task.ps1 -Times 08:00,17:30 -Register
#
# Times are this PC's local time (IST here). Two runs a day at most: Remotive asks for at most 4 reads a day and
# Himalayas refreshes once a day, so more runs add nothing. Remove with:
#   Unregister-ScheduledTask -TaskName 'SiteBlitz Job Radar' -Confirm:$false
param(
  [string[]]$Times = @('08:00'),
  [switch]$Register
)
$ErrorActionPreference = 'Stop'

# With -File, "-Times 08:00,17:30" arrives as one string: split it here.
$Times = @($Times | ForEach-Object { $_ -split ',' } | ForEach-Object { $_.Trim() } | Where-Object { $_ })
$TaskName = 'SiteBlitz Job Radar'
$Cmd = Join-Path $PSScriptRoot 'run-radar.cmd'
$Node = (Get-Command node -ErrorAction Stop).Source

# cmd /c needs the whole command in one extra pair of quotes when the paths contain spaces.
$Argument = '/c ""' + $Cmd + '" "' + $Node + '""'
$Action = New-ScheduledTaskAction -Execute 'cmd.exe' -Argument $Argument
$Triggers = @($Times | ForEach-Object { New-ScheduledTaskTrigger -Daily -At $_ })
# StartWhenAvailable: a run missed while the PC was off or asleep starts when it is back.
$Settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries `
  -MultipleInstances IgnoreNew -ExecutionTimeLimit (New-TimeSpan -Minutes 30)

Write-Output "Task name : $TaskName"
Write-Output "Runs      : daily at $($Times -join ', ') (local time)"
Write-Output "Command   : cmd.exe $Argument"
Write-Output "Output    : bots\job-radar\out\whatsapp-<date>.txt, out\latest.json, log in out\run.log"

if (-not $Register) {
  Write-Output 'Plan only. Run again with -Register to create the task.'
  exit 0
}

Register-ScheduledTask -TaskName $TaskName -Action $Action -Trigger $Triggers -Settings $Settings `
  -Description 'Collects fresh jobs with direct apply links and writes the WhatsApp queue (SiteBlitz Job Radar). Sends nothing.' -Force | Out-Null
Write-Output "Registered '$TaskName'. Check it with: Get-ScheduledTask -TaskName '$TaskName'"
