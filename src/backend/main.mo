import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";

actor {
  // Types
  type ContactSubmission = {
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
    timestamp : Time.Time;
  };

  type Announcement = {
    id : Text;
    title : Text;
    excerpt : Text;
    category : Text;
    date : Time.Time;
    hasImage : Bool;
  };

  module Announcement {
    public func compare(announcement1 : Announcement, announcement2 : Announcement) : Order.Order {
      Text.compare(announcement1.id, announcement2.id);
    };
  };

  // Storage
  let contactSubmissions = Map.empty<Text, ContactSubmission>();
  let announcements = Map.empty<Text, Announcement>();

  // Initialize with 3 sample announcements
  let sampleAnnouncements = [
    {
      id = "1";
      title = "School Opening";
      excerpt = "Welcome to the new school year!";
      category = "General";
      date = Time.now();
      hasImage = true;
    },
    {
      id = "2";
      title = "Sports Day";
      excerpt = "Get ready for an exciting sports day!";
      category = "Events";
      date = Time.now();
      hasImage = false;
    },
    {
      id = "3";
      title = "Parent-Teacher Meeting";
      excerpt = "Join us for the annual parent-teacher meeting.";
      category = "Meetings";
      date = Time.now();
      hasImage = true;
    },
  ];

  for (announcement in sampleAnnouncements.values()) {
    announcements.add(announcement.id, announcement);
  };

  // Contact Form Submission
  public shared ({ caller }) func submitContactForm(name : Text, email : Text, phone : Text, message : Text) : async () {
    let id = Time.now().toText();
    let submission : ContactSubmission = {
      name;
      email;
      phone;
      message;
      timestamp = Time.now();
    };
    contactSubmissions.add(id, submission);
  };

  // Get All Contact Submissions (Admin only)
  public query ({ caller }) func getAllContactSubmissions() : async [ContactSubmission] {
    contactSubmissions.values().toArray();
  };

  // Get All Announcements
  public query ({ caller }) func getAllAnnouncements() : async [Announcement] {
    announcements.values().toArray().sort();
  };

  // Get Announcements by Category
  public query ({ caller }) func getAnnouncementsByCategory(category : Text) : async [Announcement] {
    let filtered = announcements.values().filter(
      func(announcement) { Text.equal(announcement.category, category) }
    );
    filtered.toArray().sort();
  };

  // Get Single Announcement by ID
  public query ({ caller }) func getAnnouncementById(id : Text) : async Announcement {
    switch (announcements.get(id)) {
      case (null) { Runtime.trap("Announcement not found") };
      case (?announcement) { announcement };
    };
  };
};
