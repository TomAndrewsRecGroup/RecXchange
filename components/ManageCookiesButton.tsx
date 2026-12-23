'use client';

/**
 * Client component for managing cookie preferences
 * Used in the cookie-policy page to allow users to reopen the consent banner
 */
export default function ManageCookiesButton() {
  const handleClick = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('cookie-consent');
      window.location.reload();
    }
  };

  return (
    <button
      onClick={handleClick}
      className="rx2-btn"
    >
      Manage Cookie Preferences
    </button>
  );
}
