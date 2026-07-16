import type { UserRecord } from "../../pages/user/types";

type UserDetailsCardProps = {
  user: UserRecord | null;
  onClose: () => void;
};

const UserDetailsCard = ({ user, onClose }: UserDetailsCardProps) => {
  if (!user) {
    return (
      <div className="text-muted">
        Select a user row and click View to inspect the details.
      </div>
    );
  }

  return (
    <div>
      <p className="mb-1">
        <strong>Full Name</strong>
        <br />
        {user.fullName}
      </p>
      <p className="mb-1">
        <strong>Email</strong>
        <br />
        {user.email}
      </p>
      <p className="mb-1">
        <strong>Mobile</strong>
        <br />
        {user.mobile}
      </p>
      <p className="mb-1">
        <strong>Projects</strong>
        <br />
        {user.projects.join(", ")}
      </p>
      <p className="mb-1">
        <strong>Budget</strong>
        <br />
        {user.budget.join(", ")}
      </p>
      <p className="text-muted small mb-0">
        Added: {user.createdAt ? new Date(user.createdAt).toLocaleString() : "N/A"}
      </p>
      <button
        type="button"
        className="btn btn-sm btn-outline-secondary mt-3"
        onClick={onClose}
      >
        Close
      </button>
    </div>
  );
};

export default UserDetailsCard;
