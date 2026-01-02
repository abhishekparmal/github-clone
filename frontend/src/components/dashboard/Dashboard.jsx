// import React, { useState, useEffect } from "react";
// import "./dashboard.css";
// import Navbar from "../Navbar";

// const Dashboard = () => {
//   const [repositories, setRepositories] = useState([]);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [suggestedRepositories, setSuggestedRepositories] = useState([]);
//   const [searchResults, setSearchResults] = useState([]);

//   useEffect(() => {
//     const userId = localStorage.getItem("userId");

//     const fetchRepositories = async () => {
//       try {
//         const response = await fetch(
//           `http://localhost:3002/repo/user/${userId}`
//         );
//         const data = await response.json();
//         setRepositories(data.repositories);
//       } catch (err) {
//         console.error("Error while fecthing repositories: ", err);
//       }
//     };

//     const fetchSuggestedRepositories = async () => {
//       try {
//         const response = await fetch(`http://localhost:3002/repo/all`);
//         const data = await response.json();
//         setSuggestedRepositories(data);
//         console.log(suggestedRepositories);
//       } catch (err) {
//         console.error("Error while fecthing repositories: ", err);
//       }
//     };

//     fetchRepositories();
//     fetchSuggestedRepositories();
//   }, []);

//   useEffect(() => {
//     if (searchQuery == "") {
//       setSearchResults(repositories);
//     } else {
//       const filteredRepo = repositories.filter((repo) =>
//         repo.name.toLowerCase().includes(searchQuery.toLowerCase())
//       );
//       setSearchResults(filteredRepo);
//     }
//   }, [searchQuery, repositories]);

//   return (
//     <>
//       <Navbar />
//       <section id="dashboard">
//         <aside>
//           <h3>Suggested Repositories</h3>
//           {suggestedRepositories.map((repo) => {
//             return (
//               <div key={repo._id}>
//                 <h4>{repo.name}</h4>
//                 <h4>{repo.description}</h4>
//               </div>
//             );
//           })}
//         </aside>
//         <main>
//           <h2>Your Repositories</h2>
//           <div id="search">
//             <input
//               type="text"
//               value={searchQuery}
//               placeholder="Search..."
//               onChange={(e) => setSearchQuery(e.target.value)}
//             />
//           </div>
//           {searchResults.map((repo) => {
//             return (
//               <div key={repo._id}>
//                 <h4>{repo.name}</h4>
//                 <h4>{repo.description}</h4>
//               </div>
//             );
//           })}
//         </main>
//         <aside>
//           <h3>Upcoming Events</h3>
//           <ul>
//             <li>
//               <p>Tech Conference - Dec 15</p>
//             </li>
//             <li>
//               <p>Developer Meetup - Dec 25</p>
//             </li>
//             <li>
//               <p>React Summit - Jan 5</p>
//             </li>
//           </ul>
//         </aside>
//       </section>
//     </>
//   );
// };

// export default Dashboard;


// import React, { useState, useEffect } from "react";
// import "./dashboard.css";
// import Navbar from "../Navbar";

// const Dashboard = () => {
//   const [repositories, setRepositories] = useState([]);
//   const [suggestedRepositories, setSuggestedRepositories] = useState([]);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [searchResults, setSearchResults] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const userId = localStorage.getItem("userId");

//     const fetchAll = async () => {
//       try {
//         const [userRes, suggestedRes] = await Promise.all([
//           fetch(`http://localhost:3000/repo/user/${userId}`),
//           fetch(`http://localhost:3000/repo/all`),
//         ]);

//         const userData = await userRes.json();
//         const suggestedData = await suggestedRes.json();

//         setRepositories(userData.repositories || []);
//         setSuggestedRepositories(suggestedData || []);
//       } catch (err) {
//         console.error("Error while fetching data:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchAll();
//   }, []);

//   // Update search results when repositories or query changes
//   useEffect(() => {
//     if (searchQuery.trim() === "") {
//       setSearchResults(repositories);
//     } else {
//       const filteredRepo = repositories.filter((repo) =>
//         repo.name.toLowerCase().includes(searchQuery.toLowerCase())
//       );
//       setSearchResults(filteredRepo);
//     }
//   }, [searchQuery, repositories]);

//   // Log whenever suggestedRepositories update
//   useEffect(() => {
//     console.log("Updated Suggested Repositories:", suggestedRepositories);
//   }, [suggestedRepositories]);

//   if (loading) {
//     return (
//       <>
//         <Navbar />
//         <div style={{ textAlign: "center", marginTop: "50px" }}>
//           <h3>Loading your dashboard...</h3>
//         </div>
//       </>
//     );
//   }

//   return (
//     <>
//       <Navbar />
//       <section id="dashboard">
//         {/* Left Sidebar */}
//         <aside>
//           <h3>Suggested Repositories</h3>
//           {suggestedRepositories.length > 0 ? (
//             suggestedRepositories.map((repo) => (
//               <div key={repo._id} className="repo-card">
//                 <h4>{repo.name}</h4>
//                 <p>{repo.description}</p>
//               </div>
//             ))
//           ) : (
//             <p>No suggested repositories found.</p>
//           )}
//         </aside>

//         {/* Main Section */}
//         <main>
//           <h2>Your Repositories</h2>
//           <div id="search">
//             <input
//               type="text"
//               value={searchQuery}
//               placeholder="Search repositories..."
//               onChange={(e) => setSearchQuery(e.target.value)}
//             />
//           </div>

//           {searchResults.length > 0 ? (
//             searchResults.map((repo) => (
//               <div key={repo._id} className="repo-card">
//                 <h4>{repo.name}</h4>
//                 <p>{repo.description}</p>
//               </div>
//             ))
//           ) : (
//             <p>No repositories found.</p>
//           )}
//         </main>

//         {/* Right Sidebar */}
//         <aside>
//           <h3>Upcoming Events</h3>
//           <ul>
//             <li>
//               <p>Tech Conference - Dec 15</p>
//             </li>
//             <li>
//               <p>Developer Meetup - Dec 25</p>
//             </li>
//             <li>
//               <p>React Summit - Jan 5</p>
//             </li>
//           </ul>
//         </aside>
//       </section>
//     </>
//   );
// };

// export default Dashboard;


import React, { useState, useEffect } from "react";
import "./dashboard.css";
import Navbar from "../Navbar";

const Dashboard = () => {
  const [repositories, setRepositories] = useState([]);
  const [suggestedRepositories, setSuggestedRepositories] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userId = localStorage.getItem("userId");

    if (!userId) {
      console.error("❌ User ID missing in localStorage");
      setLoading(false);
      return;
    }

    const fetchAll = async () => {
      try {
        const [userRes, suggestedRes] = await Promise.all([
          fetch(`http://localhost:3000/repo/user/${userId}`),
          fetch(`http://localhost:3000/repo/all`),
        ]);

        const userData = await userRes.json();
        const suggestedData = await suggestedRes.json();

        setRepositories(userData.repositories || []);
        setSuggestedRepositories(suggestedData || []);
        setSearchResults(userData.repositories || []);
      } catch (err) {
        console.error("❌ Error while fetching dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setSearchResults(repositories);
    } else {
      const filtered = repositories.filter((repo) =>
        repo.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(filtered);
    }
  }, [searchQuery, repositories]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div style={{ textAlign: "center", marginTop: "50px" }}>
          <h3>Loading your dashboard...</h3>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <section id="dashboard">
        {/* Left Sidebar */}
        <aside>
          <h3>Suggested Repositories</h3>
          {suggestedRepositories.length > 0 ? (
            suggestedRepositories.map((repo) => (
              <div key={repo._id} className="repo-card">
                <h4>{repo.name}</h4>
                <p>{repo.description}</p>
              </div>
            ))
          ) : (
            <p>No suggested repositories found.</p>
          )}
        </aside>

        {/* Main Section */}
        <main>
          <h2>Your Repositories</h2>

          <div id="search">
            <input
              type="text"
              value={searchQuery}
              placeholder="Search repositories..."
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {searchResults.length > 0 ? (
            searchResults.map((repo) => (
              <div key={repo._id} className="repo-card">
                <h4>{repo.name}</h4>
                <p>{repo.description}</p>
              </div>
            ))
          ) : (
            <p>No repositories found.</p>
          )}
        </main>

        {/* Right Sidebar */}
        <aside>
          <h3>Upcoming Events</h3>
          <ul>
            <li>
              <p>Tech Conference - Dec 15</p>
            </li>
            <li>
              <p>Developer Meetup - Dec 25</p>
            </li>
            <li>
              <p>React Summit - Jan 5</p>
            </li>
          </ul>
        </aside>
      </section>
    </>
  );
};

export default Dashboard;
