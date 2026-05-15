App = {
  account: "0x0",

  init: function() {
    return App.render();
  },

  render: function() {
    var loader = $("#loader");
    var content = $("#content");

    // Hide loader and show content
    loader.hide();
    content.show();

    // Demo account
    App.account = "0x123456789ABCDEF";
    $("#accountAddress").html("Your Account: " + App.account);

    // Demo candidates
    var candidates = [
      { id: 1, name: "Alice", votes: 5 },
      { id: 2, name: "Bob", votes: 3 },
      { id: 3, name: "Charlie", votes: 7 }
    ];

    var candidatesResults = $("#candidatesResults");
    candidatesResults.empty();

    var candidatesSelect = $("#candidatesSelect");
    candidatesSelect.empty();

    candidates.forEach(function(candidate) {
      // Add table row
      var row = "<tr><th>" + candidate.id + "</th><td>" + candidate.name + "</td><td>" + candidate.votes + "</td></tr>";
      candidatesResults.append(row);

      // Add dropdown option
      var option = "<option value='" + candidate.id + "'>" + candidate.name + "</option>";
      candidatesSelect.append(option);
    });
  },

  castVote: function() {
    var candidateId = $("#candidatesSelect").val();

    alert("Vote casted successfully for Candidate ID: " + candidateId);

    // Simulate loading effect
    $("#content").hide();
    $("#loader").show();

    setTimeout(function() {
      $("#loader").hide();
      $("#content").show();
    }, 1000);
  }
};

$(function() {
  $(window).on("load", function() {
    App.init();
  });
});