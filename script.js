fetch("data/works.json")
    .then(response => response.json())
    .then(works => {
        console.log(works);
    });