
import { useEffect, useState } from "react";
import {
  X,
  Plus,
  Video,
  FileText,
  Pencil,
  Trash2,
  Upload,
  RefreshCw,
} from "lucide-react";
import api from "../../services/api";

function CourseMaterialsManager({ course, onClose }) {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [editingId, setEditingId] = useState(null);

  const initialForm = {
    title: "",
    youtube_url: "",
    pdf: null,
  };

  const [form, setForm] = useState(initialForm);

  const fetchMaterials = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(
        `/admin/courses/${course.id}/materials`
      );

      const result = response.data.data;

      setMaterials(
        Array.isArray(result)
          ? result
          : Array.isArray(result?.data)
            ? result.data
            : []
      );
    } catch (err) {
      console.error("Fetch materials failed:", err);
      setError(
        err.response?.data?.message ||
        "Unable to load course materials."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMaterials();
  }, [course.id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePdfChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (file.type !== "application/pdf") {
      setError("Only PDF files are allowed.");
      e.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("PDF file size must not exceed 10MB.");
      e.target.value = "";
      return;
    }

    setError("");
    setForm((prev) => ({
      ...prev,
      pdf: file,
    }));
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!form.title.trim()) {
      setError("Please enter material title.");
      return;
    }

    if (!form.youtube_url.trim() && !form.pdf && !editingId) {
      setError("Please provide a YouTube URL or PDF file.");
      return;
    }

    if (
      form.youtube_url.trim() &&
      !/^https?:\/\/(www\.)?(youtube\.com|youtu\.be)\//i.test(
        form.youtube_url.trim()
      )
    ) {
      setError("Please enter a valid YouTube URL.");
      return;
    }

    try {
      setSaving(true);

      const payload = new FormData();

      payload.append("title", form.title.trim());
      payload.append(
        "youtube_url",
        form.youtube_url.trim()
      );

      if (form.pdf) {
        payload.append("pdf", form.pdf);
      }

      if (editingId) {
        payload.append("_method", "PUT");

        await api.post(
          `/admin/course-materials/${editingId}`,
          payload
        );

        setSuccess("Material updated successfully!");
      } else {
        await api.post(
          `/admin/courses/${course.id}/materials`,
          payload
        );

        setSuccess("Material added successfully!");
      }

      resetForm();
      await fetchMaterials();
    } catch (err) {
      console.error("Save material failed:", err);

      const validationErrors = err.response?.data?.errors;

      if (validationErrors) {
        setError(
          Object.values(validationErrors).flat().join("\n")
        );
      } else {
        setError(
          err.response?.data?.message ||
          "Unable to save material."
        );
      }
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (material) => {
    setEditingId(material.id);

    setForm({
      title: material.title || "",
      youtube_url: material.youtube_url || "",
      pdf: null,
    });

    setError("");
    setSuccess("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (material) => {
    const confirmed = window.confirm(
      `Delete "${material.title}"?`
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await api.delete(
        `/admin/course-materials/${material.id}`
      );

      setSuccess("Material deleted successfully!");

      if (editingId === material.id) {
        resetForm();
      }

      await fetchMaterials();
    } catch (err) {
      console.error("Delete material failed:", err);

      setError(
        err.response?.data?.message ||
        "Unable to delete material."
      );
    }
  };

  const getPdfName = (path) => {
    if (!path) return "PDF attached";

    return path.split("/").pop();
  };

  return (
    <div
      className="modal d-block"
      tabIndex="-1"
      role="dialog"
      aria-modal="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1100,
        backgroundColor: "rgba(0,0,0,0.6)",
        overflowY: "auto",
        padding: "20px 12px",
      }}
      onClick={onClose}
    >
      <div
        className="modal-dialog modal-xl modal-dialog-centered"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content border-0 shadow">

          <div className="modal-header">
            <div>
              <h5 className="modal-title fw-bold">
                Course Materials
              </h5>

              <small className="text-muted">
                {course.title}
              </small>
            </div>

            <button
              type="button"
              className="btn-close"
              onClick={onClose}
              aria-label="Close"
            />
          </div>

          <div className="modal-body">

            {error && (
              <div className="alert alert-danger">
                {error.split("\n").map((item, index) => (
                  <div key={index}>{item}</div>
                ))}
              </div>
            )}

            {success && (
              <div className="alert alert-success">
                {success}
              </div>
            )}

            {/* Add / Edit Material Form */}
            <div className="card border shadow-sm mb-4">
              <div className="card-header bg-light">
                <h6 className="mb-0 fw-bold">
                  {editingId ? "Edit Material" : "Add New Material"}
                </h6>
              </div>

              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">

                    <div className="col-12">
                      <label className="form-label fw-semibold">
                        Material Title *
                      </label>

                      <input
                        type="text"
                        name="title"
                        className="form-control"
                        placeholder="e.g. Introduction to Laravel"
                        value={form.title}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        <Video
                          size={17}
                          className="me-1 text-danger"
                        />
                        YouTube Video URL
                      </label>

                      <input
                        type="url"
                        name="youtube_url"
                        className="form-control"
                        placeholder="https://www.youtube.com/watch?v=..."
                        value={form.youtube_url}
                        onChange={handleInputChange}
                      />

                      <small className="text-muted">
                        YouTube link மட்டும் சேர்க்கலாம்.
                      </small>
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        <FileText
                          size={17}
                          className="me-1 text-danger"
                        />
                        PDF Material
                      </label>

                      <input
                        type="file"
                        className="form-control"
                        accept="application/pdf,.pdf"
                        onChange={handlePdfChange}
                      />

                      <small className="text-muted">
                        PDF only. Maximum 10MB.
                      </small>

                      {form.pdf && (
                        <small className="d-block text-success mt-1">
                          Selected: {form.pdf.name}
                        </small>
                      )}
                    </div>

                    <div className="col-12">
                      <small className="text-muted">
                        You can add a YouTube link, a PDF, or both
                        in one material.
                      </small>
                    </div>

                    <div className="col-12 d-flex gap-2">
                      <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={saving}
                      >
                        {saving ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" />
                            Saving...
                          </>
                        ) : (
                          <>
                            {editingId ? (
                              <Pencil size={16} className="me-1" />
                            ) : (
                              <Plus size={17} className="me-1" />
                            )}

                            {editingId
                              ? "Update Material"
                              : "Add Material"}
                          </>
                        )}
                      </button>

                      {editingId && (
                        <button
                          type="button"
                          className="btn btn-outline-secondary"
                          onClick={resetForm}
                          disabled={saving}
                        >
                          Cancel Edit
                        </button>
                      )}
                    </div>

                  </div>
                </form>
              </div>
            </div>

            {/* Existing Materials */}
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="fw-bold mb-0">
                Existing Materials ({materials.length})
              </h6>

              <button
                className="btn btn-sm btn-outline-primary"
                onClick={fetchMaterials}
                disabled={loading}
              >
                <RefreshCw size={15} className="me-1" />
                Refresh
              </button>
            </div>

            {loading ? (
              <div className="text-center py-4">
                <div className="spinner-border text-primary" />
                <p className="mt-2 mb-0">
                  Loading materials...
                </p>
              </div>
            ) : materials.length === 0 ? (
              <div className="text-center border rounded-3 py-5">
                <FileText
                  size={40}
                  className="text-muted mb-2"
                />
                <h6>No materials added yet</h6>
                <p className="text-muted mb-0">
                  Add YouTube videos or PDF materials above.
                </p>
              </div>
            ) : (
              <div className="list-group">
                {materials.map((material) => (
                  <div
                    key={material.id}
                    className="list-group-item p-3"
                  >
                    <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">

                      <div className="flex-grow-1">
                        <h6 className="fw-semibold mb-2">
                          {material.title}
                        </h6>

                        <div className="d-flex flex-wrap gap-2">
                          {material.youtube_url && (
                            <span className="badge bg-danger">
                              <Video
                                size={12}
                                className="me-1"
                              />
                              YouTube Video
                            </span>
                          )}

                          {material.pdf_path && (
                            <span className="badge bg-success">
                              <FileText
                                size={12}
                                className="me-1"
                              />
                              PDF Available
                            </span>
                          )}
                        </div>

                        {material.pdf_path && (
                          <small className="text-muted d-block mt-2">
                            {getPdfName(material.pdf_path)}
                          </small>
                        )}
                      </div>

                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-sm btn-outline-primary"
                          onClick={() => handleEdit(material)}
                        >
                          <Pencil size={15} className="me-1" />
                          Edit
                        </button>

                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDelete(material)}
                        >
                          <Trash2 size={15} className="me-1" />
                          Delete
                        </button>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>

          <div className="modal-footer">
            <button
              className="btn btn-secondary"
              onClick={onClose}
            >
              Close
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default CourseMaterialsManager;
