# Ежедневное напоминание о занятии английским.
# Запускается задачей Windows, которую создаёт reminder-setup.bat

$examDate = Get-Date "2026-08-24"
$daysLeft = [math]::Round(($examDate - (Get-Date).Date).TotalDays)

if ($daysLeft -gt 1) {
    $title = "Пора позаниматься английским"
    $text  = "До экзамена $daysLeft дн. 20 минут сегодня - и день закрыт. Открой English Exam Trainer."
} elseif ($daysLeft -eq 1) {
    $title = "Завтра экзамен!"
    $text  = "Сегодня генеральная репетиция: все 6 тем вслух и пораньше спать."
} elseif ($daysLeft -eq 0) {
    $title = "Сегодня экзамен - удачи!"
    $text  = "Перечитай шпаргалку фраз, дыши ровно и говори громко. You can do it!"
} else {
    exit
}

$shown = $false

# 1) Пробуем нормальное уведомление Windows
try {
    [void][Windows.UI.Notifications.ToastNotificationManager, Windows.UI.Notifications, ContentType = WindowsRuntime]
    [void][Windows.Data.Xml.Dom.XmlDocument, Windows.Data.Xml.Dom.XmlDocument, ContentType = WindowsRuntime]

    $xml = @"
<toast duration="long">
  <visual>
    <binding template="ToastText02">
      <text id="1">$title</text>
      <text id="2">$text</text>
    </binding>
  </visual>
</toast>
"@

    $doc = New-Object Windows.Data.Xml.Dom.XmlDocument
    $doc.LoadXml($xml)
    $toast = New-Object Windows.UI.Notifications.ToastNotification $doc
    $appId = "{1AC14E77-02E7-4E5D-B744-2EB1AE5198B7}\WindowsPowerShell\v1.0\powershell.exe"
    [Windows.UI.Notifications.ToastNotificationManager]::CreateToastNotifier($appId).Show($toast)
    $shown = $true
} catch {
    $shown = $false
}

# 2) Если не вышло - обычное окошко, оно работает всегда
if (-not $shown) {
    Add-Type -AssemblyName System.Windows.Forms
    [System.Windows.Forms.MessageBox]::Show($text, $title, 'OK', 'Information') | Out-Null
}
