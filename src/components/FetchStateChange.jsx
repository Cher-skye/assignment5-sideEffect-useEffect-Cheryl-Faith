import React, { useState, useEffect } from "react";

function CategoryFetcher() {
    const [category, setCategory] = useState("posts");
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setLoading(true);

        fetch(`https://jsonplaceholder.typicode.com/${category}`)
            .then(response => response.json())
            .then(json => {
                setData(json);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching data:", error);
                setLoading(false);
            });
    }, [category]); 
    return (
        <div style={{ textAlign: "center", marginTop: "30px" }}>
            <h1>Category: {category}</h1>

            <select value={category} onChange={e => setCategory(e.target.value)}>
                <option value="posts">Posts</option>
                <option value="comments">Comments</option>
                <option value="users">Users</option>
            </select>

            {loading ? (
                <p>Loading {category}...</p>
            ) : (
                <ul style={{ textAlign: "left", maxWidth: "600px", margin: "20px auto" }}>
                    {data.slice(0, 5).map(item => (
                        <li key={item.id}>
                            {category === "users" ? item.name : item.title || item.body}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default CategoryFetcher;