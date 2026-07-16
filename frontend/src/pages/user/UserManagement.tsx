import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useState,
} from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { FiEye, FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import CommonSearch from "../../components/common/CommonSearch";
import DataTable from "../../components/common/DataTable";
import Modal from "../../components/common/Modal";
import UserDetailsCard from "../../components/user/UserDetailsCard";
import {
  defaultUserFormValues,
  type UserFormValues,
  type UserRecord,
} from "./types";
import {
  createUser,
  fetchUserById,
  fetchUsers,
  removeUser,
  updateUser,
} from "./services/userService";

const AddUpdateUser = lazy(() => import("../../components/user/AddUpdateUser"));

const PAGE_SIZE = 10;

const UserManagement = () => {
  const [users, setUsers] = useState<UserRecord[]>([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [formMode, setFormMode] = useState<"create" | "edit">("create");
  const [activeUser, setActiveUser] = useState<UserRecord | null>(null);
  const [viewUser, setViewUser] = useState<UserRecord | null>(null);
  const [showFormModal, setShowFormModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const totalPages = Math.max(1, Math.ceil(totalUsers / PAGE_SIZE));

  const loadUsers = useCallback(
    async (pageToLoad = currentPage, search = searchTerm) => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetchUsers({
          page: pageToLoad,
          limit: PAGE_SIZE,
          search: search.trim() || undefined,
        });

        setUsers(response.users);
        setTotalUsers(response.total);

        if (
          response.users.length === 0 &&
          pageToLoad > 1 &&
          response.total > 0
        ) {
          setCurrentPage(pageToLoad - 1);
        }
      } catch (error) {
        console.error("Failed to load users:", error);
        setError("Unable to load users right now.");
        setUsers([]);
      } finally {
        setLoading(false);
      }
    },
    [currentPage, searchTerm],
  );

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadUsers();
    }, 300);

    return () => {
      window.clearTimeout(timer);
    };
  }, [loadUsers]);

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const handleRefresh = useCallback(async () => {
    await loadUsers(currentPage, searchTerm);
  }, [currentPage, loadUsers, searchTerm]);

  const openCreateModal = () => {
    setFormMode("create");
    setActiveUser(null);
    setViewUser(null);
    setShowFormModal(true);
  };

  const closeFormModal = () => {
    setShowFormModal(false);
    setFormMode("create");
    setActiveUser(null);
  };

  const closeDetailsModal = () => {
    setShowDetailsModal(false);
    setViewUser(null);
  };

  const handleViewUser = useCallback(async (userId: string) => {
    try {
      const user = await fetchUserById(userId);
      setViewUser(user);
      setShowDetailsModal(true);
    } catch (error) {
      console.error("Failed to fetch user:", error);
      setError("Unable to load user details right now.");
    }
  }, []);

  const handleEditUser = useCallback((user: UserRecord) => {
    setFormMode("edit");
    setActiveUser(user);
    setViewUser(null);
    setShowFormModal(true);
  }, []);

  const handleDeleteUser = async (user: UserRecord) => {
    const confirmed = window.confirm(
      `Delete ${user.fullName}? This action cannot be undone.`,
    );

    if (!confirmed) {
      return;
    }

    try {
      await removeUser(user.id);
      await handleRefresh();

      if (viewUser?.id === user.id) {
        setViewUser(null);
        setShowDetailsModal(false);
      }

      if (activeUser?.id === user.id) {
        setActiveUser(null);
        setFormMode("create");
        setShowFormModal(false);
      }
    } catch (error) {
      console.error("Failed to delete user:", error);
      setError("Unable to delete user right now.");
    }
  };

  const handleSubmit = async (
    values: UserFormValues,
    resetForm: () => void,
  ) => {
    try {
      setError(null);

      if (formMode === "create") {
        await createUser(values);
      } else if (activeUser) {
        await updateUser(activeUser.id, values);
      }

      resetForm();
      closeFormModal();
      await handleRefresh();
    } catch (err) {
      console.error("Failed to save user:", err);
      setError("Unable to save user right now.");
    }
  };

  const columns: ColumnDef<UserRecord, unknown>[] = [
    {
      accessorKey: "fullName",
      header: "Full Name",
    },
    {
      accessorKey: "email",
      header: "Email",
    },
    {
      accessorKey: "mobile",
      header: "Mobile",
    },
    {
      id: "projects",
      header: "Projects",
      accessorFn: (row) => row.projects.join(", "),
      cell: ({ getValue }) => getValue<string>(),
    },
    {
      id: "budget",
      header: "Budget",
      accessorFn: (row) => row.budget.join(", "),
      cell: ({ getValue }) => getValue<string>(),
    },
    {
      id: "actions",
      header: "Actions",
      enableSorting: false,
      cell: ({ row }) => {
        const user = row.original;
        return (
          <div className="d-flex gap-2">
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={() => void handleViewUser(user.id)}
            >
              <FiEye />
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline-primary"
              onClick={() => handleEditUser(user)}
            >
              <FiEdit2 />
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline-danger"
              onClick={() => void handleDeleteUser(user)}
            >
              <FiTrash2 />
            </button>
          </div>
        );
      },
    },
  ];

  return (
    <div className="user-management-page container py-4">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start gap-3 mb-4">
        <div>
          <h2 className="mb-1">User Module</h2>
          <p className="text-muted mb-0">
            Create, update, view, and delete users with the super admin API.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primary d-flex align-items-center gap-2"
          onClick={openCreateModal}
        >
          <FiPlus /> Add User
        </button>
      </div>

      <div className="row gy-4">
        <div className="col-12">
          <div className="card shadow-sm border-light">
            <div className="card-body">
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2 mb-3">
                <h5 className="card-title mb-0">
                  Users Table {totalUsers ? `(${totalUsers})` : ""}
                </h5>
                <CommonSearch
                  value={searchTerm}
                  onChange={handleSearchChange}
                  placeholder="Search users"
                />
              </div>

              {error ? (
                <div className="alert alert-danger py-2 small">{error}</div>
              ) : null}

              {loading ? (
                <div className="py-5 text-center text-muted">
                  Loading users...
                </div>
              ) : users.length === 0 ? (
                <div className="py-5 text-center text-muted border rounded-3 bg-light">
                  No users found.
                </div>
              ) : (
                <>
                  <DataTable columns={columns} data={users} />

                  <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 mt-3">
                    <div className="text-muted small">
                      Page {currentPage} of {totalPages}
                    </div>
                    <div className="d-flex gap-2">
                      <button
                        type="button"
                        className="btn btn-outline-secondary btn-sm"
                        disabled={currentPage === 1}
                        onClick={() =>
                          setCurrentPage((prev) => Math.max(1, prev - 1))
                        }
                      >
                        Previous
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline-secondary btn-sm"
                        disabled={currentPage >= totalPages}
                        onClick={() =>
                          setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                        }
                      >
                        Next
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={showFormModal}
        onClose={closeFormModal}
        title={formMode === "create" ? "Create User" : "Edit User"}
        size="xl"
      >
        <Suspense fallback={<div className="text-muted">Loading form...</div>}>
          <AddUpdateUser
            mode={formMode}
            initialValues={
              activeUser
                ? {
                    fullName: activeUser.fullName,
                    email: activeUser.email,
                    mobile: activeUser.mobile,
                    password: "",
                    securePin: "",
                    projects: activeUser.projects,
                    budget: activeUser.budget,
                  }
                : defaultUserFormValues
            }
            onSubmit={handleSubmit}
            onCancel={closeFormModal}
          />
        </Suspense>
      </Modal>

      <Modal
        isOpen={showDetailsModal}
        onClose={closeDetailsModal}
        title="User Details"
        size="lg"
      >
        <UserDetailsCard user={viewUser} onClose={closeDetailsModal} />
      </Modal>
    </div>
  );
};

export default UserManagement;
