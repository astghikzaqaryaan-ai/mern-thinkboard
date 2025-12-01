import { useState, useEffect } from 'react';
import { BookCopy, ChevronDown } from 'lucide-react';
import '../styles/Dropdown.css';
import { useSelector } from "react-redux";
import { useGetCategoriesQuery } from "../features/category/categoryApiSlice";
import { useNavigate } from 'react-router-dom';

const CategoriesDropdown = ({ title = "Categories" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const lang = useSelector(state => state.language.lang);
  const navigate = useNavigate();

  const { data, isLoading, isError } = useGetCategoriesQuery({ page: 1, limit: 100 });
  const categories = data?.ids.map(id => data.entities[id]) || [];

  useEffect(() => {
    const handleResize = () => setIsTouch(window.innerWidth <= 1200);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleDropdown = () => {
    if (isTouch) setIsOpen(prev => !prev);
  };

  return (
    <li
      className="nav_list bg-light has-dropdown"
      onMouseEnter={() => !isTouch && setIsOpen(true)}
      onMouseLeave={() => !isTouch && setIsOpen(false)}
      style={{ position: "relative" }}
    >
      <div className="nav_link" onClick={toggleDropdown}>
        <div className='float-left'>
          <BookCopy className="hd-irss" size={20}/>
          <span>{title}</span>
        </div>
        <ChevronDown className={`dropdown-icon ${isOpen ? "rotate" : ""}`} size={14} />
      </div>

      {!isTouch && isOpen && <div className="hover-bridge"></div>}

      {isOpen && (
        <div className={`dropDownProfile ${isOpen ? "active" : ""}`}>
          <ul>
            {categories.map(cat => {
              const label = lang === "en" ? cat.name : cat.translations?.[lang] || cat.name;
              return (
                <li
                  key={cat._id}
                  onClick={() => {
                    navigate(`/categories/${cat.slug}`);
                    setIsOpen(false);
                  }}
                  style={{ cursor: "pointer" }}
                >
                  {label}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </li>
  );
};

export default CategoriesDropdown;
