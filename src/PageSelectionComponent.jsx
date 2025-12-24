import { useState } from "react";

export default function PageSelectionComponent() {
  const [allPages, setAllPages] = useState(false);
  const [selectedPages, setSelectedPages] = useState({
    page1: false,
    page2: false,
    page3: false,
    page4: false,
  });

  const handleAllPagesChange = (e) => {
    const isChecked = e.target.checked;
    setAllPages(isChecked);
    setSelectedPages({
      page1: isChecked,
      page2: isChecked,
      page3: isChecked,
      page4: isChecked,
    });
  };

  const handlePageChange = (page) => {
    const updated = { ...selectedPages, [page]: !selectedPages[page] };
    setSelectedPages(updated);

    const allChecked = Object.values(updated).every((v) => v);
    setAllPages(allChecked);
  };

  const handleDone = () => {
    console.log("Selected pages:", selectedPages);
  };

  return (
    <div
      className="bg-card-light rounded shadow-card hover:shadow-card-hover transition-all duration-300 border border-border-light overflow-hidden"
      style={{
        width: "370px",
        height: "326px",
        borderRadius: "6px",
        borderWidth: "1px",
        paddingTop: "10px",
        paddingBottom: "10px",
      }}
    >
      {/* All Pages */}
      <div className="px-5 py-2">
        <label className="flex items-center justify-between cursor-pointer group">
          <span className="text-text-light font-normal text-sm group-hover:text-gray-900 transition-colors">
            All pages
          </span>
          <input
            type="checkbox"
            checked={allPages}
            onChange={handleAllPagesChange}
            className="custom-checkbox focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
          />
        </label>
      </div>

      {/* Divider */}
      <div className="h-px bg-border-light my-2 mx-5"></div>

      {/* Individual Pages */}
      <div className="flex flex-col px-5 space-y-4 py-2 mb-4">
        {["page1", "page2", "page3", "page4"].map((page, index) => (
          <label
            key={page}
            className="flex items-center justify-between cursor-pointer group"
          >
            <span className="text-text-light font-normal text-sm group-hover:text-gray-900 transition-colors">
              Page {index + 1}
            </span>
            <input
              type="checkbox"
              checked={selectedPages[page]}
              onChange={() => handlePageChange(page)}
              className="custom-checkbox focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
            />
          </label>
        ))}
      </div>

      {/* Divider */}
      <div className="h-px bg-border-light my-2 mx-5"></div>

      {/* Done Button */}
      <div className="px-5 pt-2 pb-2">
        <button
          onClick={handleDone}
          className="w-full bg-primary hover:bg-primary-hover text-gray-900 font-medium py-2.5 px-4 rounded transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 text-sm"
        >
          Done
        </button>
      </div>
    </div>
  );
}
