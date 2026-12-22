import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  adminLogin,
  adminLogout,
  adminRequest,
  isAdminLoggedIn,
  mediaUrl,
} from "../api";
import "../styles/AdminPage.css";

/* =========================================================
   ADMIN RESOURCES
   Only the required 7 sections are included.
   ========================================================= */

const resources = {
  // doctors: {
  //   label: "Doctors",
  //   singular: "Doctor",
  //   columns: [
  //     "name",
  //     "category",
  //     "qualification",
  //     "order",
  //     "is_active",
  //   ],
  //   fields: [
  //     ["name", "Name"],
  //     ["specialty", "Specialty"],
  //     ["qualification", "Qualification"],

  //     [
  //       "category",
  //       "Category",
  //       "select",
  //       [
  //         ["medical_director", "Medical Director"],
  //         ["specialist", "Specialist Doctor"],
  //         ["general", "General Dentist"],
  //       ],
  //     ],

  //     ["bio", "Bio", "textarea"],
  //     [
  //       "specialties",
  //       "Specialist treatments (one per line)",
  //       "textarea",
  //     ],
  //     ["order", "Display order", "number"],
  //     ["is_active", "Active", "checkbox"],
  //     ["photo", "Photo", "file", "image"],
  //   ],
  // },

  doctors: {
  label: "Doctors",
  singular: "Doctor",

  columns: [
    "name",
    "category",
    "qualification",
    "order",
    "is_active",
  ],

  fields: [
    ["name", "Name"],
    ["qualification", "Qualification"],

    [
      "category",
      "Category",
      "select",
      [
        ["medical_director", "Medical Director"],
        ["specialist", "Specialist Doctor"],
        ["general", "General Dentist"],
      ],
    ],

    ["order", "Display order", "number"],
    ["is_active", "Active", "checkbox"],
    ["photo", "Photo", "file", "image"],
  ],
},

  // treatments: {
  //   label: "Treatments",
  //   singular: "Treatment",
  //   columns: ["name", "slug", "order"],
  //   fields: [
  //     ["name", "Name"],
  //     ["slug", "Slug"],
  //     ["description", "Description", "textarea"],
  //     ["order", "Display order", "number"],
  //     ["photo", "Image", "file", "image"],
  //   ],
  // },

//   treatments: {
//   label: "Treatments",
//   singular: "Treatment",
//   columns: ["name", "order"],
//   fields: [
//     ["name", "Name"],
//     ["order", "Display order", "number"],
//     ["photo", "Image", "file", "image"],
//   ],
// },

treatments: {
  label: "Treatments",
  singular: "Treatment",
  columns: ["name", "order"],
  fields: [
    ["name", "Name"],
    ["order", "Display order", "number"],
    ["image", "Image", "file", "image"],
  ],
},

  // services: {
  //   label: "Services",
  //   singular: "Service",
  //   columns: ["name", "slug", "order"],
  //   fields: [
  //     ["name", "Name"],
  //     ["slug", "Slug"],
  //     ["description", "Description", "textarea"],
  //     ["order", "Display order", "number"],
  //     ["icon", "Icon", "file", "image"],
  //     ["photo", "Photo", "file", "image"],
  //   ],
  // },

//   services: {
//   label: "Services",
//   singular: "Service",
//   columns: ["name", "order"],
//   fields: [
//     ["name", "Name"],
//     ["order", "Display order", "number"],
//     ["photo", "Image", "file", "image"],
//   ],
// },

// services: {
//   label: "Services",
//   singular: "Service",
//   columns: ["name", "order"],
//   fields: [
//     ["name", "Name"],
//     ["order", "Display order", "number"],
//     ["image", "Image", "file", "image"],
//   ],
// },

// services: {
//   label: "Services",
//   singular: "Service",
//   columns: ["name", "order"],
//   fields: [
//     ["name", "Name"],
//     ["order", "Display order", "number"],
//     ["image", "Image", "file", "image"],
//     ["icon", "Service Icon", "file", "image"],
//   ],
// },

services: {
  label: "Services",
  singular: "Service",
  columns: ["name", "description", "order"],
  fields: [
    ["name", "Name"],
    ["description", "Description", "textarea"],
    ["order", "Display order", "number"],
    ["image", "Image", "file", "image"],
    ["icon", "Service Icon", "file", "image"],
    ["page_slug", "Detail page for the 'View details' button (slug from Service Pages, e.g. dental-implants; leave empty for no button)"],
  ],
},

  "page-seo": {
    label: "Page SEO",
    singular: "Page",
    columns: ["label", "meta_title", "meta_description"],
    fields: [
      ["label", "Page name (for your reference)"],
      ["page_key", "Page key (do not change: home, services, facilities, doctors, about, contact, blog)"],
      ["meta_title", "Meta title (about 60 characters, shown in Google results). Leave empty to keep the current default."],
      ["meta_description", "Meta description (about 155 characters, shown in Google results). Leave empty to keep the current default.", "textarea"],
      ["order", "Display order", "number"],
    ],
  },

  "service-pages": {
    label: "Service Pages",
    singular: "Service page",
    defaults: { is_published: true, order: 0, faqs: [] },
    columns: ["name", "slug", "is_published", "order"],
    fields: [
      ["name", "Name (short, used in links and breadcrumbs)"],
      ["slug", "URL slug (page address is /slug - do not change once live)"],
      ["is_published", "Published (untick to hide the page)", "checkbox"],
      ["order", "Display order", "number"],
      ["meta_title", "Meta title (about 60 characters, shown in Google results)"],
      ["meta_description", "Meta description (about 155 characters, shown in Google results)", "textarea"],
      ["h1", "Page heading (H1)"],
      ["intro", "Short introduction (under the heading)", "textarea"],
      ["image", "Main image", "file", "image"],
      ["image_alt", "Image alt text (describe the image for search engines)"],
      ["overview_heading", "Overview heading"],
      ["overview", "Overview text (one paragraph per line)", "textarea"],
      ["benefits", "Benefits (one per line)", "textarea"],
      ["steps", "What to expect - steps (one per line, in order)", "textarea"],
      ["faqs", "Frequently asked questions", "faqs"],
      ["related_slugs", "Related pages (optional, slugs separated by commas, e.g. dental-crowns, dentures)"],
    ],
  },

  "blog-posts": {
    label: "Blog Posts",
    singular: "Blog post",
    get defaults() {
      return {
        is_published: true,
        author: "Genet Dental Team",
        faqs: [],
        published_on: new Date().toLocaleDateString("en-CA"),
      };
    },
    columns: ["title", "category", "published_on", "is_published"],
    fields: [
      ["title", "Title"],
      ["slug", "URL slug (article address is /blog/slug - do not change once live)"],
      ["is_published", "Published (untick to keep as a draft)", "checkbox"],
      ["published_on", "Publish date (future dates stay hidden until that day)", "date"],
      ["category", "Category (e.g. Dental Care, Implants)"],
      ["author", "Author"],
      ["excerpt", "Summary shown on the blog list (about 160 characters)", "textarea"],
      ["cover_image", "Cover image", "file", "image"],
      ["cover_alt", "Cover image alt text (describe the image for search engines)"],
      ["content", "Article text. Use ## for a heading, ### for a subheading, - for bullets, 1. for numbers, **bold**, [link text](/dental-implants). Leave a blank line between paragraphs.", "textarea"],
      ["faqs", "Frequently asked questions (shown at the end of the article, optional)", "faqs"],
      ["meta_title", "Meta title (about 60 characters, shown in Google results)"],
      ["meta_description", "Meta description (about 155 characters, shown in Google results)", "textarea"],
      ["related_service_slug", "Promote a service page at the end of the post (optional, slug e.g. dental-implants)"],
    ],
  },

  facilities: {
    label: "Facilities",
    singular: "Facility",
    columns: ["name", "order"],
    fields: [
      ["name", "Name"],
      ["description", "Description", "textarea"],
      ["order", "Display order", "number"],
      ["photo", "Photo", "file", "image"],
    ],
  },

  testimonials: {
    label: "Testimonials",
    singular: "Testimonial",
    columns: [
      "patient_name",
      "role_label",
      "rating",
      "order",
    ],
    fields: [
      ["patient_name", "Patient name"],
      ["role_label", "Label"],
      ["quote", "Testimonial", "textarea"],
      ["rating", "Rating (1–5)", "number"],
      ["order", "Display order", "number"],
    ],
  },

  gallery: {
    label: "Gallery",
    singular: "Gallery image",
    columns: ["caption", "order"],
    fields: [
      ["caption", "Caption"],
      ["order", "Display order", "number"],
      ["photo", "Photo", "file", "image"],
    ],
  },
};

/* =========================================================
   ADMIN SIDEBAR
   ========================================================= */

const ADMIN_SECTIONS = [
  ["doctors", "Doctors"],
  ["treatments", "Treatments"],
  ["services", "Services"],
  ["page-seo", "Page SEO (Home, About...)"],
  ["service-pages", "Service Pages"],
  ["blog-posts", "Blog Posts"],
  ["facilities", "Facilities"],
  ["gallery", "Gallery"],
  ["testimonials", "Testimonials"],
  ["video", "Video"],
];

/* =========================================================
   LOGIN
   ========================================================= */

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();

    setBusy(true);
    setError("");

    try {
      await adminLogin(username, password);

      navigate("/admin/doctors", {
        replace: true,
      });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <div className="admin-login">
      <div className="login-card">
        {/* <div className="admin-mark">G</div> */}

        <p className="admin-eyebrow">
          GENET DENTAL
        </p>

        <h1>Content Admin</h1>

        <p className="muted">
          Sign in to manage the seven website content
          sections.
        </p>

        <form
          onSubmit={submit}
          className="admin-form"
        >
          <label>
            Username

            <input
              value={username}
              onChange={(e) =>
                setUsername(e.target.value)
              }
              autoComplete="username"
              required
            />
          </label>

          <label>
            Password

            <input
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              autoComplete="current-password"
              required
            />
          </label>

          {error && (
            <div className="alert error">
              {error}
            </div>
          )}

          <button
            className="admin-primary"
            disabled={busy}
          >
            {busy
              ? "Signing in…"
              : "Sign in"}
          </button>
        </form>

        <p className="login-help">
          Use the authorized Django staff account.
          The password is never stored in the frontend.
        </p>
      </div>
    </div>
  );
}

/* =========================================================
   CRUD PAGE
   ========================================================= */

function CrudPage({ resource }) {
  const cfg = resources[resource];

  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function load() {
    setLoading(true);
    setError("");

    try {
      const data = await adminRequest(
        `${resource}/`
      );

      setItems(
        Array.isArray(data)
          ? data
          : []
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [resource]);

  /* =======================================================
     SAVE
     ======================================================= */

  // async function save(values) {
  //   const fd = new FormData();
async function save(values) {
  const fd = new FormData();

  const preparedValues = {
    ...values,
  };

  // if (resource === "doctors") {
  //   const categoryLabels = {
  //     medical_director: "Medical Director",
  //     specialist: "Specialist Doctor",
  //     general: "General Dentist",
  //   };

  //   preparedValues.specialty =
  //     categoryLabels[values.category] || "General Dentist";

  //   if (Array.isArray(values.specialties)) {
  //     preparedValues.specialties = values.specialties
  //       .map((item) => String(item || "").trim())
  //       .filter(Boolean)
  //       .join("\n");
  //   }
  // }

  if (resource === "doctors") {
  const categoryLabels = {
    medical_director: "Medical Director",
    specialist: "Specialist Doctor",
    general: "General Dentist",
  };

  preparedValues.specialty =
    categoryLabels[values.category] ||
    "General Dentist";

  if (values.category === "specialist") {
    if (Array.isArray(values.specialties)) {
      preparedValues.specialties =
        values.specialties
          .map((item) =>
            String(item || "").trim()
          )
          .filter(Boolean)
          .join("\n");
    }
  } else {
    // Non-specialists should not have
    // specialist areas.
    preparedValues.specialties = "";

    // Bio is used for Medical Director
    // and General Dentist.
    preparedValues.bio =
      String(values.bio || "").trim();
  }
}

  if (cfg.fields.some(([, , type]) => type === "faqs")) {
    // The FAQ editor works with an array; the API receives it as JSON text.
    preparedValues.faqs = JSON.stringify(
      Array.isArray(values.faqs) ? values.faqs : []
    );
  }

  const fileFields = new Set(
    cfg.fields
      .filter(([, , type]) => type === "file")
      .map(([name]) => name)
  );

  Object.entries(preparedValues).forEach(
    ([key, value]) => {
      if (fileFields.has(key)) {
        if (value instanceof File) {
          fd.append(key, value);
        }

        return;
      }

      if (
        value !== undefined &&
        value !== null
      ) {
        fd.append(
          key,
          String(value)
        );
      }
    }
  );

  const path = values.id
    ? `${resource}/${values.id}/`
    : `${resource}/`;

  await adminRequest(path, {
    method: values.id
      ? "PATCH"
      : "POST",
    body: fd,
  });

  setEditing(null);

  setNotice(
    `${cfg.singular} saved successfully.`
  );

  await load();
}
  

  //   const fileFields = new Set(
  //     cfg.fields
  //       .filter(([, , type]) => type === "file")
  //       .map(([name]) => name)
  //   );

  //   Object.entries(values).forEach(
  //     ([key, value]) => {
  //       if (fileFields.has(key)) {
  //         if (value instanceof File) {
  //           fd.append(key, value);
  //         }

  //         return;
  //       }

  //       if (
  //         value !== undefined &&
  //         value !== null
  //       ) {
  //         fd.append(
  //           key,
  //           String(value)
  //         );
  //       }
  //     }
  //   );

  //   const path = values.id
  //     ? `${resource}/${values.id}/`
  //     : `${resource}/`;

  //   await adminRequest(path, {
  //     method: values.id
  //       ? "PATCH"
  //       : "POST",
  //     body: fd,
  //   });

  //   setEditing(null);

  //   setNotice(
  //     `${cfg.singular} saved successfully.`
  //   );

  //   await load();
  // }

  /* =======================================================
     DELETE
     ======================================================= */

  async function remove(item) {
    const name =
      item.name ||
      item.patient_name ||
      item.caption ||
      "this item";

    if (
      !window.confirm(
        `Delete ${name}? This cannot be undone.`
      )
    ) {
      return;
    }

    try {
      await adminRequest(
        `${resource}/${item.id}/`,
        {
          method: "DELETE",
        }
      );

      setNotice(
        `${cfg.singular} deleted.`
      );

      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <div className="page-title">
        <div>
          <p className="admin-eyebrow">
            CONTENT MANAGEMENT
          </p>

          <h1>{cfg.label}</h1>

          <p className="muted">
            Manage the content published on
            the Genet Dental website.
          </p>
        </div>

        <button
          className="admin-primary"
          onClick={() =>
            setEditing({ ...(cfg.defaults || {}) })
          }
        >
          + Add {cfg.singular}
        </button>
      </div>

      {notice && (
        <div className="alert success">
          {notice}
        </div>
      )}

      {error && (
        <div className="alert error">
          {error}
        </div>
      )}

      {editing && (
        <Editor
          cfg={cfg}
          initial={editing}
          onCancel={() =>
            setEditing(null)
          }
          onSave={save}
        />
      )}

      {resource === "gallery" ? (
        <GalleryGrid
          items={items}
          loading={loading}
          onEdit={setEditing}
          onDelete={remove}
        />
      ) : (
        <Table
          items={items}
          loading={loading}
          cfg={cfg}
          onEdit={setEditing}
          onDelete={remove}
        />
      )}
    </div>
  );
}

/* =========================================================
   TABLE
   ========================================================= */

function Table({
  items,
  loading,
  cfg,
  onEdit,
  onDelete,
}) {
  if (loading) {
    return (
      <div className="table-card empty">
        Loading…
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="table-card empty">
        No {cfg.label.toLowerCase()} yet.
        Add the first one.
      </div>
    );
  }

  return (
    <div className="table-card">
      <table>
        <thead>
          <tr>
            {cfg.columns.map((column) => (
              <th key={column}>
                {labelFor(column)}
              </th>
            ))}

            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              {cfg.columns.map(
                (column) => (
                  <td key={column}>
                    {renderCell(
                      column,
                      item[column]
                    )}
                  </td>
                )
              )}

              <td className="actions">
                <button
                  onClick={() =>
                    onEdit(item)
                  }
                >
                  Edit
                </button>

                <button
                  className="danger"
                  onClick={() =>
                    onDelete(item)
                  }
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* =========================================================
   GALLERY GRID
   ========================================================= */

function GalleryGrid({
  items,
  loading,
  onEdit,
  onDelete,
}) {
  if (loading) {
    return (
      <div className="table-card empty">
        Loading gallery…
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="table-card empty">
        No gallery images yet.
      </div>
    );
  }

  return (
    <div className="gallery-admin-grid">
      {items.map((item) => (
        <article
          className="gallery-admin-card"
          key={item.id}
        >
          {item.photo ? (
            <img
              src={mediaUrl(item.photo)}
              alt={
                item.caption ||
                "Gallery image"
              }
            />
          ) : (
            <div className="gallery-placeholder">
              No image
            </div>
          )}

          <div className="gallery-admin-body">
            <strong>
              {item.caption ||
                "Untitled image"}
            </strong>

            <span>
              Order: {item.order ?? 0}
            </span>

            <div className="actions">
              <button
                onClick={() =>
                  onEdit(item)
                }
              >
                Edit
              </button>

              <button
                className="danger"
                onClick={() =>
                  onDelete(item)
                }
              >
                Delete
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}


// function DoctorFields({ values, setValues }) {
//   const category = values.category || "general";

//   const update = (name, value) => {
//     setValues((state) => ({
//       ...state,
//       [name]: value,
//     }));
//   };

//   // const specialties = Array.isArray(values.specialties)
//   //   ? values.specialties
//   //   : [""];

//   const specialties = Array.isArray(values.specialties)
//   ? values.specialties
//   : typeof values.specialties === "string" &&
//     values.specialties.trim()
//     ? values.specialties
//         .split("\n")
//         .map((item) => item.trim())
//         .filter(Boolean)
//     : [""];

//   function updateSpecialty(index, value) {
//     const next = [...specialties];
//     next[index] = value;

//     update("specialties", next);
//   }

//   function addSpecialty() {
//     update("specialties", [
//       ...specialties,
//       "",
//     ]);
//   }

//   function removeSpecialty(index) {
//     const next = specialties.filter(
//       (_, itemIndex) => itemIndex !== index
//     );

//     update(
//       "specialties",
//       next.length ? next : [""]
//     );
//   }

//   return (
//     <>
//       <Field
//         name="name"
//         label="Name"
//         type="text"
//         value={values.name}
//         setValue={(value) =>
//           update("name", value)
//         }
//       />

//       <Field
//         name="qualification"
//         label="Qualification"
//         type="text"
//         value={values.qualification}
//         setValue={(value) =>
//           update("qualification", value)
//         }
//       />

//       <Field
//         name="category"
//         label="Category"
//         type="select"
//         options={[
//           ["medical_director", "Medical Director"],
//           ["specialist", "Specialist Doctor"],
//           ["general", "General Dentist"],
//         ]}
//         value={category}
//         setValue={(value) =>
//           update("category", value)
//         }
//       />

//       <Field
//         name="photo"
//         label="Doctor Image"
//         type="file"
//         accept="image"
//         value={values.photo}
//         setValue={(value) =>
//           update("photo", value)
//         }
//       />

//       {category === "specialist" ? (
//         <div className="specialty-editor full">
//           <div className="specialty-editor-head">
//             <div>
//               <strong>Specialist Areas</strong>
//               <p>
//                 Add as many specialist areas as needed.
//               </p>
//             </div>
//           </div>

//           <div className="specialty-list">
//             {specialties.map(
//               (specialty, index) => (
//                 <div
//                   className="specialty-row"
//                   key={index}
//                 >
//                   <input
//                     type="text"
//                     value={specialty}
//                     placeholder="e.g. Dental Implants"
//                     onChange={(event) =>
//                       updateSpecialty(
//                         index,
//                         event.target.value
//                       )
//                     }
//                   />

//                   <button
//                     type="button"
//                     className="specialty-remove"
//                     onClick={() =>
//                       removeSpecialty(index)
//                     }
//                     aria-label="Remove specialty"
//                   >
//                     −
//                   </button>
//                 </div>
//               )
//             )}
//           </div>

//           <button
//             type="button"
//             className="specialty-add"
//             onClick={addSpecialty}
//           >
//             + Add Specialty Area
//           </button>
//         </div>
//       ) : (
//         <div className="full">
//           <Field
//             name="bio"
//             label="Bio"
//             type="textarea"
//             value={values.bio}
//             setValue={(value) =>
//               update("bio", value)
//             }
//           />
//         </div>
//       )}

//       <Field
//         name="order"
//         label="Display order"
//         type="number"
//         value={values.order ?? 0}
//         setValue={(value) =>
//           update("order", value)
//         }
//       />

//       <Field
//         name="is_active"
//         label="Active"
//         type="checkbox"
//         value={values.is_active ?? true}
//         setValue={(value) =>
//           update("is_active", value)
//         }
//       />
//     </>
//   );
// }


function DoctorFields({ values, setValues }) {
  const category = values.category || "general";

  const update = (name, value) => {
    setValues((state) => ({
      ...state,
      [name]: value,
    }));
  };

  const specialties = Array.isArray(values.specialties)
    ? values.specialties
    : typeof values.specialties === "string" &&
      values.specialties.trim()
    ? values.specialties
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean)
    : [""];

  function updateSpecialty(index, value) {
    const next = [...specialties];
    next[index] = value;

    update("specialties", next);
  }

  function addSpecialty() {
    update("specialties", [
      ...specialties,
      "",
    ]);
  }

  function removeSpecialty(index) {
    const next = specialties.filter(
      (_, itemIndex) => itemIndex !== index
    );

    update(
      "specialties",
      next.length ? next : [""]
    );
  }

  function changeCategory(value) {
    update("category", value);

    // Specialist → keep specialist areas
    if (value === "specialist") {
      return;
    }

    // Medical Director / General Dentist → use Bio
    update("specialties", "");
  }

  return (
    <>
      {/* NAME */}
      <Field
        name="name"
        label="Name"
        type="text"
        value={values.name}
        setValue={(value) =>
          update("name", value)
        }
      />

      {/* QUALIFICATION */}
      <Field
        name="qualification"
        label="Qualification"
        type="text"
        value={values.qualification}
        setValue={(value) =>
          update("qualification", value)
        }
      />

      {/* CATEGORY */}
      <Field
        name="category"
        label="Category"
        type="select"
        options={[
          ["medical_director", "Medical Director"],
          ["specialist", "Specialist Doctor"],
          ["general", "General Dentist"],
        ]}
        value={category}
        setValue={changeCategory}
      />

      {/* IMAGE */}
      <Field
        name="photo"
        label="Doctor Image"
        type="file"
        accept="image"
        value={values.photo}
        setValue={(value) =>
          update("photo", value)
        }
      />

      {/* SPECIALIST */}
      {category === "specialist" ? (
        <div className="specialty-editor full">
          <div className="specialty-editor-head">
            <div>
              <strong>Specialist Areas</strong>

              <p>
                Add all specialist treatment areas.
                You can add as many as needed.
              </p>
            </div>
          </div>

          <div className="specialty-list">
            {specialties.map(
              (specialty, index) => (
                <div
                  className="specialty-row"
                  key={index}
                >
                  <input
                    type="text"
                    value={specialty}
                    placeholder="e.g. Dental Implants"
                    onChange={(event) =>
                      updateSpecialty(
                        index,
                        event.target.value
                      )
                    }
                  />

                  <button
                    type="button"
                    className="specialty-remove"
                    onClick={() =>
                      removeSpecialty(index)
                    }
                    aria-label="Remove specialty"
                  >
                    −
                  </button>
                </div>
              )
            )}
          </div>

          <button
            type="button"
            className="specialty-add"
            onClick={addSpecialty}
          >
            + Add Specialty Area
          </button>
        </div>
      ) : (
        /* MEDICAL DIRECTOR / GENERAL DENTIST */
        <div className="full">
          <Field
            name="bio"
            label="Bio"
            type="textarea"
            value={values.bio}
            setValue={(value) =>
              update("bio", value)
            }
          />
        </div>
      )}

      {/* ORDER */}
      <Field
        name="order"
        label="Display order"
        type="number"
        value={values.order ?? 0}
        setValue={(value) =>
          update("order", value)
        }
      />

      {/* ACTIVE */}
      <Field
        name="is_active"
        label="Active"
        type="checkbox"
        value={values.is_active ?? true}
        setValue={(value) =>
          update("is_active", value)
        }
      />
    </>
  );
}

/* =========================================================
   EDITOR
   ========================================================= */

function Editor({
  cfg,
  initial,
  onCancel,
  onSave,
}) {
  const [values, setValues] =
    useState({
      ...initial,
    });

  const [busy, setBusy] =
    useState(false);

  const [error, setError] =
    useState("");

  async function submit(event) {
    event.preventDefault();

    setBusy(true);
    setError("");

    try {
      await onSave(values);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="editor-card">
      <div className="editor-head">
        <div>
          <p className="admin-eyebrow">
            {initial.id
              ? "EDIT"
              : "NEW"}
          </p>

          <h2>
            {initial.id
              ? `Edit ${cfg.singular}`
              : `Add ${cfg.singular}`}
          </h2>
        </div>

        <button
          type="button"
          className="icon-btn"
          onClick={onCancel}
        >
          ×
        </button>
      </div>

      <form
        className="admin-form editor-grid"
        onSubmit={submit}
      >
{cfg === resources.doctors ? (
  <DoctorFields
    values={values}
    setValues={setValues}
  />
) : (
  cfg.fields.map(
    ([
      name,
      label,
      type,
      accept,
      options,
    ]) => (
      <Field
        key={name}
        name={name}
        label={label}
        type={type}
        accept={
          type === "file"
            ? accept
            : undefined
        }
        options={
          type === "select"
            ? accept
            : options
        }
        value={values[name]}
        setValue={(value) =>
          setValues(
            (state) => ({
              ...state,
              [name]: value,
            })
          )
        }
      />
    )
  )
)}

        {error && (
          <div className="alert error full">
            {error}
          </div>
        )}

        <div className="editor-actions full">
          <button
            type="button"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button
            className="admin-primary"
            disabled={busy}
          >
            {busy
              ? "Saving…"
              : "Save changes"}
          </button>
        </div>
      </form>
    </div>
  );
}

/* =========================================================
   FIELD
   ========================================================= */

function Field({
  name,
  label,
  type,
  accept,
  options,
  value,
  setValue,
}) {
  /* =======================================================
     FILE
     ======================================================= */

  if (type === "file") {
    return (
      <label className="upload-field">
        {label}

        <div className="upload-box">
          {typeof value === "string" &&
            value && (
              <img
                src={mediaUrl(value)}
                alt="Current"
              />
            )}

          <input
            type="file"
            accept={
              accept === "image"
                ? "image/*"
                : "video/*"
            }
            onChange={(event) =>
              setValue(
                event.target.files?.[0] ||
                  ""
              )
            }
          />

          <span>
            {value?.name ||
              (value
                ? "Choose a replacement"
                : "Choose file")}
          </span>
        </div>
      </label>
    );
  }

  /* =======================================================
     FAQS (question and answer rows)
     ======================================================= */

  if (type === "faqs") {
    const rows = Array.isArray(value) ? value : [];

    const update = (index, key, text) =>
      setValue(
        rows.map((row, i) =>
          i === index ? { ...row, [key]: text } : row
        )
      );

    return (
      <div className="faq-field full">
        <span>{label}</span>

        {rows.map((row, index) => (
          <div className="faq-row" key={index}>
            <input
              placeholder="Question"
              value={row.q ?? ""}
              onChange={(event) =>
                update(index, "q", event.target.value)
              }
            />

            <textarea
              rows="3"
              placeholder="Answer"
              value={row.a ?? ""}
              onChange={(event) =>
                update(index, "a", event.target.value)
              }
            />

            <button
              type="button"
              className="icon-btn"
              aria-label="Remove question"
              onClick={() =>
                setValue(rows.filter((_, i) => i !== index))
              }
            >
              ×
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={() =>
            setValue([...rows, { q: "", a: "" }])
          }
        >
          + Add question
        </button>
      </div>
    );
  }

  /* =======================================================
     TEXTAREA
     ======================================================= */

  if (type === "textarea") {
    return (
      <label>
        {label}

        <textarea
          rows={name === "content" ? "18" : "5"}
          value={value ?? ""}
          onChange={(event) =>
            setValue(
              event.target.value
            )
          }
        />
      </label>
    );
  }

  /* =======================================================
     CHECKBOX
     ======================================================= */

  if (type === "checkbox") {
    return (
      <label className="check-field">
        <input
          type="checkbox"
          checked={Boolean(value)}
          onChange={(event) =>
            setValue(
              event.target.checked
            )
          }
        />

        {" "}
        {label}
      </label>
    );
  }

  /* =======================================================
     SELECT
     ======================================================= */

  if (type === "select") {
    const safeOptions =
      Array.isArray(options)
        ? options
        : [];

    return (
      <label>
        {label}

        <select
          value={value ?? ""}
          onChange={(event) =>
            setValue(
              event.target.value
            )
          }
        >
          {safeOptions.map(
            ([optionValue, optionText]) => (
              <option
                value={optionValue}
                key={optionValue}
              >
                {optionText}
              </option>
            )
          )}
        </select>
      </label>
    );
  }

  /* =======================================================
     NORMAL INPUT
     ======================================================= */

  return (
    <label>
      {label}

      <input
        type={
          type === "number" || type === "date"
            ? type
            : "text"
        }
        value={value ?? ""}
        onChange={(event) =>
          setValue(
            type === "number"
              ? Number(
                  event.target.value
                )
              : event.target.value
          )
        }
      />
    </label>
  );
}

/* =========================================================
   VIDEO ADMIN PAGE
   ========================================================= */

function VideoPage() {
  const [info, setInfo] =
    useState(null);

  const [file, setFile] =
    useState(null);

  const [busy, setBusy] =
    useState(false);

  const [error, setError] =
    useState("");

  const [notice, setNotice] =
    useState("");

  async function load() {
    try {
      const data =
        await adminRequest(
          "clinic-info/"
        );

      setInfo(data);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    load();
  }, []);

  /* =======================================================
     UPLOAD / REPLACE VIDEO
     ======================================================= */

  async function upload() {
    if (!file) {
      setError(
        "Choose a video file first."
      );

      return;
    }

    if (!info?.id) {
      setError(
        "Clinic information could not be loaded."
      );

      return;
    }

    setBusy(true);
    setError("");
    setNotice("");

    const fd = new FormData();

    fd.append(
      "excellence_video",
      file
    );

    try {
      await adminRequest(
        `clinic-info/${info.id}/`,
        {
          method: "PATCH",
          body: fd,
        }
      );

      setFile(null);

      setNotice(
        "Homepage video replaced successfully."
      );

      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  /* =======================================================
     DELETE VIDEO
     ======================================================= */

  async function remove() {
    if (
      !window.confirm(
        "Delete the current homepage video?"
      )
    ) {
      return;
    }

    setBusy(true);
    setError("");
    setNotice("");

    try {
      await adminRequest(
        "clinic-info/video/",
        {
          method: "DELETE",
        }
      );

      setNotice(
        "Homepage video deleted."
      );

      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  if (!info) {
    return (
      <div className="table-card empty">
        Loading video…
      </div>
    );
  }

  const url =
    info.excellence_video
      ? mediaUrl(
          info.excellence_video
        )
      : "";

  return (
    <div>
      <div className="page-title">
        <div>
          <p className="admin-eyebrow">
            HOMEPAGE MEDIA
          </p>

          <h1>Video</h1>

          <p className="muted">
            Manage the video displayed in
            the Excellence in Dental Care
            section.
          </p>
        </div>
      </div>

      <div className="settings-card video-manager">
        {url ? (
          <video
            className="admin-video"
            src={url}
            controls
            playsInline
          />
        ) : (
          <div className="video-empty">
            No homepage video is currently
            uploaded.
          </div>
        )}

        <label className="video-upload">
          Upload / replace video

          <input
            type="file"
            accept="video/mp4,video/webm,video/quicktime,video/*"
            onChange={(event) =>
              setFile(
                event.target.files?.[0] ||
                  null
              )
            }
          />

          <span>
            {file?.name ||
              "Choose a video"}
          </span>
        </label>

        <div className="video-actions">
          <button
            className="admin-primary"
            onClick={upload}
            disabled={
              busy || !file
            }
          >
            {busy
              ? "Working…"
              : "Upload / Replace"}
          </button>

          {url && (
            <button
              className="danger-button"
              onClick={remove}
              disabled={busy}
            >
              Delete Video
            </button>
          )}
        </div>

        {notice && (
          <div className="alert success">
            {notice}
          </div>
        )}

        {error && (
          <div className="alert error">
            {error}
          </div>
        )}
      </div>
    </div>
  );
}

/* =========================================================
   HELPERS
   ========================================================= */

function labelFor(key) {
  return key
    .replaceAll("_", " ")
    .replace(
      /\b\w/g,
      (character) =>
        character.toUpperCase()
    );
}

function renderCell(key, value) {
  if (typeof value === "boolean") {
    return value ? "Yes" : "No";
  }

  if (
    value === null ||
    value === undefined ||
    value === ""
  ) {
    return "—";
  }

  if (key === "specialties") {
    return String(value)
      .split("\n")
      .join(", ");
  }

  if (
    typeof value === "string" &&
    value.length > 70
  ) {
    return `${value.slice(0, 70)}…`;
  }

  return String(value);
}

/* =========================================================
   ADMIN PAGE
   ========================================================= */

export default function AdminPage() {
  const location =
    useLocation();

  const navigate =
    useNavigate();

  const [logged, setLogged] =
    useState(
      isAdminLoggedIn()
    );

  const [mobileOpen, setMobileOpen] =
    useState(false);

  const section =
    location.pathname
      .replace(/^\/admin\/?/, "")
      .replace(/\/$/, "") ||
    "doctors";

  const validSection =
    resources[section]
      ? section
      : section === "video"
      ? "video"
      : "doctors";

  const go = (key) => {
    navigate(`/admin/${key}`);

    setMobileOpen(false);
  };

  useEffect(() => {
    setLogged(
      isAdminLoggedIn()
    );
  }, [location.pathname]);

  const content = useMemo(
    () =>
      validSection === "video"
        ? <VideoPage />
        : (
          <CrudPage
            resource={validSection}
          />
        ),
    [validSection]
  );

  if (!logged) {
    return <Login />;
  }

  return (
    <div className="admin-shell">
      {mobileOpen && (
        <button
          className="admin-backdrop"
          aria-label="Close menu"
          onClick={() =>
            setMobileOpen(false)
          }
        />
      )}

      <aside
        className={`admin-sidebar ${
          mobileOpen
            ? "mobile-open"
            : ""
        }`}
      >
        <div className="brand">
          {/* <div className="admin-mark">
            G
          </div> */}

          <div>
            <strong>
              GENET DENTAL
            </strong>

            <small>
              CONTENT ADMIN
            </small>
          </div>
        </div>

        <nav aria-label="Content management">
          {ADMIN_SECTIONS.map(
            ([key, label]) => (
              <button
                key={key}
                className={
                  validSection === key
                    ? "active"
                    : ""
                }
                onClick={() =>
                  go(key)
                }
              >
                {label}
              </button>
            )
          )}
        </nav>

        <button
          className="logout"
          onClick={() => {
            adminLogout();

            setLogged(false);

            navigate(
              "/admin",
              {
                replace: true,
              }
            );
          }}
        >
          Sign out
        </button>
      </aside>

      <main className="admin-main">
        <div className="admin-mobile-head">
          <button
            className="admin-menu-button"
            onClick={() =>
              setMobileOpen(
                (value) => !value
              )
            }
            aria-label="Open admin menu"
          >
            ☰
          </button>

          <strong>
            Genet Dental Admin
          </strong>
        </div>

        {content}
      </main>
    </div>
  );
}