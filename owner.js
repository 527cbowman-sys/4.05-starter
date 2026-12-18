// 4.05 The Owner's Page
// Dana signs in here, sees every review, and approves new ones.

// Paste the same URL and key you used in script.js.
const SUPABASE_URL = "PASTE-YOUR-PROJECT-URL-HERE";
const SUPABASE_KEY = "PASTE-YOUR-PUBLISHABLE-KEY-HERE";

// Dana's sign-in pass from Supabase. Empty until she signs in.
let token = "";

const signInCard = document.getElementById("signin-card");
const signInForm = document.getElementById("signin-form");
const signInMessage = document.getElementById("signin-message");
const ownerArea = document.getElementById("owner-area");


// ----- Sign in -----

signInForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  // Step 2: send the email and password to Supabase. Save the token it sends back.


});


// ----- Get every review -----

async function loadAllReviews() {
  // Step 3: fetch every review, newest first. Send Dana's token with it.


}


// ----- Approve one review -----

async function approveReview(id) {
  // Step 4: change approved to true for the review with this id.


}


// ----- Build the review cards (done for you) -----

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
