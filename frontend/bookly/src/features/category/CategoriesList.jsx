import { useNavigate } from 'react-router-dom';
import { useSelector } from "react-redux";
import { useGetCategoriesQuery } from "./categoryApiSlice";

const CategoriesList = () => {
  const navigate = useNavigate();
  const lang = useSelector((state) => state.language.lang);

  // Fetch categories from RTK Query
  const { data: categoriesData, isLoading, isError } = useGetCategoriesQuery({ page: 1, limit: 100 });

  if (isLoading) return <p>Loading categories...</p>;
  if (isError) return <p>Failed to load categories</p>;

  // Use normalized data
  const categories = categoriesData ? Object.values(categoriesData.entities) : [];

  return (
    <>
      <div style={{ marginTop: "8rem" }}>
        <button
          className="btn-primary"
          onClick={() => navigate("/dash/categories/new")}
        >
          Create Category
        </button>
      </div>

      <div style={{ marginTop: "2rem" }}>
        <h2>Categories</h2>
        <ul>
          {categories.map((cat) => {
            const label = lang === "en"
              ? cat.name
              : cat.translations?.[lang] || cat.name;

            return (
              <li
                key={cat.id || cat._id}
                style={{ cursor: "pointer", padding: "0.5rem 0" }}
                onClick={() => navigate(`/dash/categories/${cat._id || cat.id}`)}
              >
                {label}
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}

export default CategoriesList;
