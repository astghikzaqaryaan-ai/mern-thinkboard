import "../styles/Search.css";

export default function Search() {
     return (
<section className="search-form">
  <form>
    <div className="search">
      <input type="text" placeholder="Search for book, author, genre..." name="search" className="search-input" />
      <svg xmlns="http://www.w3.org/2000/svg" width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-search-icon lucide-search"><path d="m21 21-4.34-4.34" /><circle cx={11} cy={11} r={8} /></svg>
    </div>
  </form>
</section>

    );
}
