import Array "mo:core/Array";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Int "mo:core/Int";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Management
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Survey Response Management
  type SurveyResponse = {
    email : Text;
    isNeighborhoodClean : Text;
    reasonForCleanliness : Text;
    whoIsResponsible : Text;
    isCivicSenseImportant : Text;
    submittedAt : Int;
  };

  module SurveyResponse {
    public func compare(r1 : SurveyResponse, r2 : SurveyResponse) : Order.Order {
      Int.compare(r2.submittedAt, r1.submittedAt);
    };
  };

  let responses = Map.empty<Int, SurveyResponse>();

  // Public function - anyone can submit
  public shared ({ caller }) func submitResponse(
    email : Text,
    isNeighborhoodClean : Text,
    reasonForCleanliness : Text,
    whoIsResponsible : Text,
    isCivicSenseImportant : Text,
  ) : async () {
    let timestamp = Time.now();
    let response : SurveyResponse = {
      email;
      isNeighborhoodClean;
      reasonForCleanliness;
      whoIsResponsible;
      isCivicSenseImportant;
      submittedAt = timestamp;
    };
    responses.add(timestamp, response);
  };

  // Public query - total number of submissions
  public query func getResponseCount() : async Nat {
    responses.size();
  };

  // Retained for upgrade compatibility (no longer used for auth)
  stable var adminPassword : Text = "Admin123";

  // Email-only admin authentication
  let adminEmail : Text = "civic.sense.your.opinion@gmail.com";

  public query func getResponsesWithEmail(email : Text) : async [SurveyResponse] {
    if (not Text.equal(email, adminEmail)) {
      Runtime.trap("Unauthorized: Invalid admin email");
    };
    responses.values().toArray().sort();
  };

  // Legacy admin-only function (kept for compatibility)
  public query ({ caller }) func getResponses() : async [SurveyResponse] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all responses");
    };
    responses.values().toArray().sort();
  };

  public query ({ caller }) func getResponsesByEmail(email : Text) : async [SurveyResponse] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view responses");
    };
    let filteredResponses = responses.values().filter(
      func(response) {
        Text.equal(response.email, email);
      }
    );
    filteredResponses.toArray().sort();
  };
};
