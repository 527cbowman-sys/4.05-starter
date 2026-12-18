// 4.05 The Owner's Page
// Dana signs in here, sees every review, and approves new ones.

const SUPABASE_URL = "https://gipfegdardufqpuabniv.supabase.co";
const SUPABASE_KEY = "sb_publishable_LS89Q9UJxP_TTwo2UbkS1g_yz4Zxz-t";

let token = "";

const signInCard = document.getElementById("signin-card");
const signInForm = document.getElementById("signin-form");
const signInMessage = document.getElementById("signin-message");
const ownerArea = document.getElementById("owner-area");

// ----- Sign in -----

signInForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  // Step 2
  const response = await fetch(SUPABASE_URL + "/auth/v1/token?grant_type=password", {
    method: "POST",
    headers: {
      apikey: SUPABASE_KEY,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email: document.getElementById("signin-email").value,
      password: document.getElementById("signin-password").value
    })
  });

  const data = await response.json();
  console.log("Sign in status: " + response.status);

  if (response.ok) {
    token = data.access_token;
    signInCard.hidden = true;
    ownerArea.hidden = false;
    loadAllReviews();
  } else {
    signInMessage.textContent = "Sign in failed. Check the email and password.";
  }
});

//79577e60-1bac-472f-9c9f-e1a6a1b5c4ed
// ----- Get every review -----

async function loadAllReviews() {
  // Step 3
  const response = await fetch(SUPABASE_URL + "/rest/v1/reviews?select=*&order=created_at.desc", {
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: "Bearer " + token
    }
  });

  if (!response.ok) {
    document.getElementById("owner-list").textContent = "Could not load reviews.";
    console.log("Error " + response.status);
    return;
  }

  const reviews = await response.json();
  console.log(reviews);
  showReviews(reviews);
}

// ----- Approve one review -----

async function approveReview(id) {
  // Step 4
  const response = await fetch(SUPABASE_URL + "/rest/v1/reviews?id=eq." + id, {
    method: "PATCH",
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: "Bearer " + token,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ approved: true })
  });

  console.log("Status " + response.status);
  loadAllReviews();
}

// ----- Build the review cards -----

function showReviews(reviews) {
  const list = document.getElementById("owner-list");
  list.textContent = "";

  if (reviews.length === 0) {
    list.textContent = "No reviews to show.";
    return;
  }

  for (let i = 0; i < reviews.length; i++) {
    const review = reviews[i];

    const card = document.createElement("div");
    card.className = "card mb-3";

    const body = document.createElement("div");
    body.className = "card-body";

    const title = document.createElement("h3");
    title.className = "h5";
    title.textContent = review.menu_item + ": " + review.rating + " out of 5";

    const comment = document.createElement("p");
    comment.textContent = review.comment;

    const name = document.createElement("p");
    name.className = "text-muted";
    name.textContent = "- " + review.name;

    body.appendChild(title);
    body.appendChild(comment);
    body.appendChild(name);

    if (review.approved) {
      const status = document.createElement("p");
      status.className = "status-approved mb-0";
      status.textContent = "Approved: showing on the menu page";
      body.appendChild(status);
    } else {
      const status = document.createElement("p");
      status.className = "status-waiting";
      status.textContent = "Waiting for approval";
      body.appendChild(status);

      const approveButton = document.createElement("button");
      approveButton.className = "btn btn-jg";
      approveButton.textContent = "Approve";
      approveButton.addEventListener("click", function () {
        approveReview(review.id);
      });
      body.appendChild(approveButton);
    }

    card.appendChild(body);
    list.appendChild(card);
  }
}
