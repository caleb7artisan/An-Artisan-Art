fetch("data/works.json")
    .then(response => response.json())
    .then(works => {
        const container = document.getElementById("worksContainer");

        works.forEach(work => {
            const card = document.createElement("article");

            const title = document.createElement("h3");
            title.textContent = work.title;

            const genre = document.createElement("p");
            genre.textContent = work.genre;

            const date = document.createElement("p");
            date.textContent = work.published_at;

            const body = document.createElement("p");
            body.textContent = work.body.slice(0,2).join("\n");
            
            card.appendChild(title);
            card.appendChild(genre);
            card.appendChild(date);
            card.appendChild(body);

            container.appendChild(card);
        });

    });