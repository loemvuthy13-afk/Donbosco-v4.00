export interface LoginSessionRecord {
  id: string;
  name: string;
  role: 'teacher' | 'manager';
  timestamp: string;
  device: string;
}

export const recordLoginSession = (role: 'teacher' | 'manager', name: string) => {
  try {
    const ua = navigator.userAgent;
    let browser = "Browser";
    let os = "Device";

    if (ua.includes("Chrome") && !ua.includes("Edg")) browser = "Google Chrome";
    else if (ua.includes("Firefox")) browser = "Firefox";
    else if (ua.includes("Safari") && !ua.includes("Chrome")) browser = "Apple Safari";
    else if (ua.includes("Edg")) browser = "Microsoft Edge";
    else if (ua.includes("Opera") || ua.includes("OPR")) browser = "Opera";

    if (ua.includes("Win")) os = "Windows PC";
    else if (ua.includes("Mac")) os = "macOS";
    else if (ua.includes("Android")) os = "Android Mobile";
    else if (ua.includes("like Mac")) os = "iOS (iPhone/iPad)";
    else if (ua.includes("Linux")) os = "Linux";

    const device = `${browser} on ${os}`;
    const newRecord: LoginSessionRecord = {
      id: 'LOG-' + Date.now(),
      name: name || (role === 'manager' ? 'School Administrator' : 'Teacher'),
      role,
      timestamp: new Date().toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      }),
      device
    };

    const existing = localStorage.getItem('brightedu_login_history');
    const logs: LoginSessionRecord[] = existing ? JSON.parse(existing) : [];
    // Avoid duplicate rapid entries within 10 seconds for same user
    const recent = logs[0];
    if (recent && recent.name === newRecord.name && recent.role === newRecord.role) {
      const timeDiff = Date.now() - Number(recent.id.replace('LOG-', ''));
      if (timeDiff < 10000) {
        return;
      }
    }

    logs.unshift(newRecord);
    if (logs.length > 50) logs.pop();
    localStorage.setItem('brightedu_login_history', JSON.stringify(logs));
  } catch (err) {
    console.error('Error recording login session:', err);
  }
};
