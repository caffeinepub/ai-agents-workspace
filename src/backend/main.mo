import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import List "mo:core/List";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Order "mo:core/Order";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Initialize the access control system state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Types
  type AgentType = {
    #translation;
    #dataEntry;
    #medicalCoding;
    #research;
    #contentWriting;
    #dataScraping;
    #transcription;
    #seo;
  };

  type AgentStatus = { #active; #idle; #paused };

  type TaskStatus = { #pending; #inProgress; #completed; #submitted };

  type WorkflowStep = { #find; #process; #review; #submit };

  type JobCategory = AgentType;

  type Agent = {
    id : Nat;
    name : Text;
    agentType : AgentType;
    description : Text;
    status : AgentStatus;
    tools : [Text];
    owner : Principal;
    createdAt : Int;
  };

  type Task = {
    id : Nat;
    agentId : Nat;
    agentName : Text;
    title : Text;
    category : JobCategory;
    status : TaskStatus;
    earnings : Nat;
    workflowStep : WorkflowStep;
    owner : Principal;
    createdAt : Int;
    completedAt : ?Int;
  };

  type JobListing = {
    id : Nat;
    title : Text;
    description : Text;
    category : JobCategory;
    estimatedEarnings : Nat;
    platform : Text;
    postedAt : Int;
    isAvailable : Bool;
  };

  type EarningsSummary = {
    total : Nat;
    completed : Nat;
    pending : Nat;
  };

  public type UserProfile = {
    name : Text;
  };

  public type WithdrawalRequest = {
    id : Nat;
    accountHolderName : Text;
    bankName : Text;
    accountNumber : Text;
    ifscCode : Text;
    swiftCode : Text;
    branchName : Text;
    amount : Nat;
    status : { #pending; #approved; #rejected };
    owner : Principal;
    requestedAt : Int;
    processedAt : ?Int;
  };

  type WithdrawalStatus = { #pending; #approved; #rejected };

  public type WithdrawalRequestInput = {
    accountHolderName : Text;
    bankName : Text;
    accountNumber : Text;
    ifscCode : Text;
    swiftCode : Text;
    branchName : Text;
    amount : Nat;
  };

  // Persistent Storage
  let agents = Map.empty<Nat, Agent>();
  let tasks = Map.empty<Nat, Task>();
  let jobListings = Map.empty<Nat, JobListing>();
  let withdrawalRequests = Map.empty<Nat, WithdrawalRequest>();
  let userProfiles = Map.empty<Principal, UserProfile>();
  var agentCounter = 0;
  var taskCounter = 0;
  var jobListingCounter = 0;
  var withdrawalCounter = 0;

  // Helpers & Persistence
  func getNextAgentId() : Nat {
    agentCounter += 1;
    agentCounter;
  };

  func getNextTaskId() : Nat {
    taskCounter += 1;
    taskCounter;
  };

  func getNextJobListingId() : Nat {
    jobListingCounter += 1;
    jobListingCounter;
  };

  func getNextWithdrawalId() : Nat {
    withdrawalCounter += 1;
    withdrawalCounter;
  };

  func validateOwnership(caller : Principal, owner : Principal) : () {
    if (not Principal.equal(caller, owner)) {
      Runtime.trap("Unauthorized: Only the owner can perform this action.");
    };
  };

  module Agent {
    public func compareByStatus(agent1 : Agent, agent2 : Agent) : Order.Order {
      switch (Text.compare(agent1.name, agent2.name)) {
        case (#equal) { compareById(agent1, agent2) };
        case (order) { order };
      };
    };

    public func compareById(agent1 : Agent, agent2 : Agent) : Order.Order {
      Nat.compare(agent1.id, agent2.id);
    };
  };

  module Task {
    public func compareByStatus(task1 : Task, task2 : Task) : Order.Order {
      switch (Text.compare(task1.title, task2.title)) {
        case (#equal) { compareById(task1, task2) };
        case (order) { order };
      };
    };

    public func compareById(task1 : Task, task2 : Task) : Order.Order {
      Nat.compare(task1.id, task2.id);
    };
  };

  module JobListing {
    public func compareById(listing1 : JobListing, listing2 : JobListing) : Order.Order {
      Nat.compare(listing1.id, listing2.id);
    };
  };

  module WithdrawalRequest {
    public func compareByRequestedAtDesc(w1 : WithdrawalRequest, w2 : WithdrawalRequest) : Order.Order {
      Int.compare(w2.requestedAt, w1.requestedAt); // Descending order: newer first
    };
  };

  // User Profile Functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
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

  // Agent Management Functions
  public shared ({ caller }) func createAgent(name : Text, agentType : AgentType, description : Text, tools : [Text]) : async Agent {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create agents");
    };
    let id = getNextAgentId();
    let agent : Agent = {
      id;
      name;
      agentType;
      description;
      status = #idle;
      tools;
      owner = caller;
      createdAt = Time.now();
    };
    agents.add(id, agent);
    agent;
  };

  public shared ({ caller }) func updateAgentStatus(id : Nat, status : AgentStatus) : async ?Agent {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update agents");
    };
    switch (agents.get(id)) {
      case (null) { null };
      case (?agent) {
        validateOwnership(caller, agent.owner);
        let updatedAgent : Agent = {
          id = agent.id;
          name = agent.name;
          agentType = agent.agentType;
          description = agent.description;
          status;
          tools = agent.tools;
          owner = agent.owner;
          createdAt = agent.createdAt;
        };
        agents.add(id, updatedAgent);
        ?updatedAgent;
      };
    };
  };

  public shared ({ caller }) func deleteAgent(id : Nat) : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete agents");
    };
    switch (agents.get(id)) {
      case (null) { false };
      case (?agent) {
        validateOwnership(caller, agent.owner);
        agents.remove(id);
        true;
      };
    };
  };

  public query ({ caller }) func getMyAgents() : async [Agent] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view their agents");
    };
    agents.values().toArray().filter(
      func(agent) {
        Principal.equal(agent.owner, caller);
      }
    );
  };

  // Task Management Functions
  public shared ({ caller }) func createTask(agentId : Nat, agentName : Text, title : Text, category : JobCategory, earnings : Nat) : async Task {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create tasks");
    };
    let id = getNextTaskId();
    let task : Task = {
      id;
      agentId;
      agentName;
      title;
      category;
      status = #pending;
      earnings;
      workflowStep = #find;
      owner = caller;
      createdAt = Time.now();
      completedAt = null;
    };
    tasks.add(id, task);
    task;
  };

  public shared ({ caller }) func updateTaskStatus(id : Nat, status : TaskStatus, workflowStep : WorkflowStep) : async ?Task {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update tasks");
    };
    switch (tasks.get(id)) {
      case (null) { null };
      case (?task) {
        validateOwnership(caller, task.owner);
        let updatedTask : Task = {
          id = task.id;
          agentId = task.agentId;
          agentName = task.agentName;
          title = task.title;
          category = task.category;
          status;
          earnings = task.earnings;
          workflowStep;
          owner = task.owner;
          createdAt = task.createdAt;
          completedAt = if (status == #completed) { ?Time.now() } else { task.completedAt };
        };
        tasks.add(id, updatedTask);
        ?updatedTask;
      };
    };
  };

  public query ({ caller }) func getMyTasks() : async [Task] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view their tasks");
    };
    tasks.values().toArray().filter(
      func(task) {
        Principal.equal(task.owner, caller);
      }
    );
  };

  // Job Listing Functions (Public read access)
  public query ({ caller }) func getJobListings() : async [JobListing] {
    jobListings.values().toArray().filter(
      func(listing) { listing.isAvailable }
    );
  };

  public query ({ caller }) func getJobListingsByCategory(category : JobCategory) : async [JobListing] {
    jobListings.values().toArray().filter(
      func(listing) {
        listing.category == category and listing.isAvailable;
      }
    );
  };

  // Earnings Functions
  public query ({ caller }) func getMyEarnings() : async EarningsSummary {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view their earnings");
    };
    let myTasksIter = tasks.values().toArray().filter(
      func(task) { Principal.equal(task.owner, caller) }
    );

    var total = 0;
    var completed = 0;
    var pending = 0;

    for (task in myTasksIter.values()) {
      total += task.earnings;
      if (task.status == #completed) {
        completed += task.earnings;
      } else { pending += task.earnings };
    };

    {
      total;
      completed;
      pending;
    };
  };

  // Job Listing Management (Admin only)
  public shared ({ caller }) func createJobListing(title : Text, description : Text, category : JobCategory, estimatedEarnings : Nat, platform : Text) : async JobListing {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can create job listings");
    };
    let id = getNextJobListingId();
    let jobListing : JobListing = {
      id;
      title;
      description;
      category;
      estimatedEarnings;
      platform;
      postedAt = Time.now();
      isAvailable = true;
    };
    jobListings.add(id, jobListing);
    jobListing;
  };

  public shared ({ caller }) func updateJobListingAvailability(id : Nat, isAvailable : Bool) : async ?JobListing {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update job listings");
    };
    switch (jobListings.get(id)) {
      case (null) { null };
      case (?listing) {
        let updatedListing : JobListing = {
          id = listing.id;
          title = listing.title;
          description = listing.description;
          category = listing.category;
          estimatedEarnings = listing.estimatedEarnings;
          platform = listing.platform;
          postedAt = listing.postedAt;
          isAvailable;
        };
        jobListings.add(id, updatedListing);
        ?updatedListing;
      };
    };
  };

  // Withdrawal Request Functions
  public shared ({ caller }) func requestWithdrawal(request : WithdrawalRequestInput) : async WithdrawalRequest {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can request withdrawals");
    };

    if (request.amount < 100) {
      Runtime.trap("Amount must be at least 100");
    };

    let id = getNextWithdrawalId();
    let withdrawal : WithdrawalRequest = {
      id;
      accountHolderName = request.accountHolderName;
      bankName = request.bankName;
      accountNumber = request.accountNumber;
      ifscCode = request.ifscCode;
      swiftCode = request.swiftCode;
      branchName = request.branchName;
      amount = request.amount;
      status = #pending;
      owner = caller;
      requestedAt = Time.now();
      processedAt = null;
    };

    withdrawalRequests.add(id, withdrawal);
    withdrawal;
  };

  public query ({ caller }) func getMyWithdrawals() : async [WithdrawalRequest] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view their withdrawals");
    };

    let myWithdrawals = withdrawalRequests.values().toArray().filter(
      func(withdrawal) {
        Principal.equal(withdrawal.owner, caller);
      }
    );

    myWithdrawals.sort(WithdrawalRequest.compareByRequestedAtDesc);
  };

  public query ({ caller }) func getAllWithdrawals() : async [WithdrawalRequest] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all withdrawals");
    };
    withdrawalRequests.values().toArray();
  };

  public shared ({ caller }) func updateWithdrawalStatus(id : Nat, status : WithdrawalStatus) : async ?WithdrawalRequest {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update withdrawal status");
    };

    switch (withdrawalRequests.get(id)) {
      case (null) { null };
      case (?withdrawal) {
        let updatedWithdrawal : WithdrawalRequest = {
          id = withdrawal.id;
          accountHolderName = withdrawal.accountHolderName;
          bankName = withdrawal.bankName;
          accountNumber = withdrawal.accountNumber;
          ifscCode = withdrawal.ifscCode;
          swiftCode = withdrawal.swiftCode;
          branchName = withdrawal.branchName;
          amount = withdrawal.amount;
          status;
          owner = withdrawal.owner;
          requestedAt = withdrawal.requestedAt;
          processedAt = ?Time.now();
        };
        withdrawalRequests.add(id, updatedWithdrawal);
        ?updatedWithdrawal;
      };
    };
  };
};
