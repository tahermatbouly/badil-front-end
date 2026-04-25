export function UserManagementPage() {
  return (
    <>
      <header className="admin-page-header">
        <div>
          <h1>User Management</h1>
          <p className="admin-subtitle">
            Verify users, manage roles (Seller / Buyer), and access policies.
          </p>
        </div>
      </header>

      <div className="admin-placeholder">
        <h2>Directory &amp; roles</h2>
        <p>
          Wire this view to your .NET 8 API for user listing, role changes, and
          audit. SRS defines Admin actions: monitor transactions, verify users,
          handle disputes, compliance reports.
        </p>
      </div>
    </>
  )
}
