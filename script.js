document.addEventListener("DOMContentLoaded", function () {
    const username = "salmaamrr395";
    const statusEl = document.getElementById("projects-status");
    const listEl = document.getElementById("projects-list");

    async function loadProjects() {
        statusEl.textContent = "Loading projects...";
        try {
            const res = await fetch(`https://api.github.com/users/${username}/repos`);
            const repos = await res.json();
            statusEl.textContent = "";
            repos.forEach(repo => {
                const div = document.createElement("div");
                div.className = "project-card";
                div.innerHTML = `<h4><a href="${repo.html_url}" target="_blank">${repo.name}</a></h4>
                                 <p>${repo.description || "No description"}</p>
                                 <p>Language: ${repo.language || "N/A"} | Stars: ${repo.stargazers_count}</p>`;
                listEl.appendChild(div);
            });
        } catch (err) {
            statusEl.textContent = "Could not load projects. Try again later.";
        }
    }

    loadProjects();
});