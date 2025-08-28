// DarkModeToggle.jsx
export default function DarkModeToggle() {
    const toggleDark = () => {
        console.log(document)
        console.log(document.documentElement);
        // console.log(object)
    document.documentElement.classList.toggle("dark");
  };

  return (
    <button
      onClick={toggleDark}
      className="fixed top-4 right-4 bg-mint  dark:bg-gray-800 px-4 py-2 rounded shadow-md shadow-white"
    >
    
    </button>
  );
}
