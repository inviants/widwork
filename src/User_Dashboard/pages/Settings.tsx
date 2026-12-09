import { useState } from "react";

const Settings = () => {

  const [emailNotification, setEmailNotification] = useState(true);
  const [pushNotification, setPushNotification] = useState(true);
  const [smsNotification, setSmsNotification] = useState(false);

  return (
    <div className="wd-page">

      <div className="wd-page-header">
        <div>
          <h1>Settings</h1>
          <p>Manage your account preferences.</p>
        </div>
      </div>

      <div className="wd-settings-card">

        <h3>Notification Preferences</h3>
        <p>Choose how you want to receive notifications.</p>

        {[
          {
            title: "Email Notifications",
            desc: "Receive updates through email.",
            value: emailNotification,
            setter: setEmailNotification,
          },
          {
            title: "Push Notifications",
            desc: "Receive notifications in your dashboard.",
            value: pushNotification,
            setter: setPushNotification,
          },
          {
            title: "SMS Notifications",
            desc: "Receive updates through SMS.",
            value: smsNotification,
            setter: setSmsNotification,
          },
        ].map((item) => (
          <div className="wd-setting-row" key={item.title}>
            <div>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>

            <button
              className={`wd-switch ${item.value ? "active" : ""}`}
              onClick={() => item.setter(!item.value)}
              aria-label={`Toggle ${item.title}`}
              aria-pressed={item.value}
            >
              <span />
            </button>
          </div>
        ))}

      </div>

      <div className="wd-settings-card">
        <h3>Security</h3>
        <p>Keep your account secure.</p>

        <div className="wd-setting-row">
          <div>
            <h4>Change Password</h4>
            <p>Update your account password.</p>
          </div>
          <button className="wd-secondary-btn">Change Password</button>
        </div>

        <div className="wd-setting-row">
          <div>
            <h4>Two-Factor Authentication</h4>
            <p>Add an extra layer of account security.</p>
          </div>
          <button className="wd-secondary-btn">Enable</button>
        </div>
      </div>

    </div>
  );
};

export default Settings;