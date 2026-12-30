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

            const readButton = document.createElement("button");
            
            readButton.textContent = "全文を読む";
            readButton.addEventListener("click", function() {
                showWorkDetail(work);
            });

            card.appendChild(title);
            card.appendChild(genre);
            card.appendChild(date);
            card.appendChild(body);
            card.appendChild(readButton);

            container.appendChild(card);
        });

    });

const gallery=document.getElementById("gallery");
const detail=document.getElementById("workDetail");

const detailTitle=document.getElementById("detailTitle");
const detailInfo=document.getElementById("detailInfo");
const detailBody=document.getElementById("detailBody");

const backButton=document.getElementById("backButton");

//検索機能
const searchButton=document.getElementById("searchButton");
const searchInput=document.getElementById("searchInput");

searchButton.addEventListener("click",function(){
    console.log(searchInput.value);
});

function showWorkDetail(work) {
    gallery.hidden=true;
    detail.hidden=false;

    detailTitle.textContent=work.title;

    detailInfo.textContent=
        work.genre+" | "+work.published_at;
    detailBody.textContent=work.body.join("\n");
}

backButton.addEventListener("click",function(){
    gallery.hidden=false;
    detail.hidden=true;
});