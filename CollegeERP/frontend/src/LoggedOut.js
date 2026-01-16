import React from "react";

export default function LoggedOut(){

    return(
    <>
  <meta charSet="utf-8" />
  <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <link
    href="https://fonts.googleapis.com/css?family=Montserrat:200,400,700"
    rel="stylesheet"
  />
  {/* Custom stlylesheet */}
  <link type="text/css" rel="stylesheet" href="css/style.css" />
  <div id="notfound">
    <div className="notfound">
      <div className="notfound-404">
        <h1>Success!</h1>
        <h2>You Have Been Logged Out Successfully</h2>
      </div>
      <a href="http://localhost:3000/">Go TO Homepage</a>'
      
    </div>
  </div>
</>

    );
}