const supabaseUrl = "https://uiqxjfilgofsdbllelvt.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVpcXhqZmlsZ29mc2RibGxlbHZ0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYwOTA4OTAsImV4cCI6MjA5MTY2Njg5MH0.4mGR01gJxBzZJc3gVHzjJuWr8dK7-idebdf6uHNipMg";

const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);

const container = document.getElementById("ordersContainer");

// LOAD ORDER
async function loadOrders() {
  const { data, error } = await supabase
    .from("order")
    .select("*")
    .order("id", { ascending: false });
    if (error) {
  console.error(error);
  return;
}

  container.innerHTML = "";

  data.forEach(order => {
    const div = document.createElement("div");
    div.className = "order-card";

    div.innerHTML = `
  <h3>${order.name} - ₹${order.total_price}</h3>
  ${(order.item || []).map(i => i.name).join(", ")}
  <p><strong>Phone:</strong> ${order.phone}</p>
  <p><strong>Address:</strong> ${order.address}</p>
  <p><strong>Status:</strong> ${order.status || "pending"}</p>

  <button class="done-btn" onclick="markDone(${order.id})">Mark Done</button>
  <button class="delete-btn" onclick="deleteOrder(${order.id})">Delete</button>
`;
    container.appendChild(div);
  });
}

// DELETE ORDER
async function deleteOrder(id) {
  await supabase.from("order").delete().eq("id", id);
  loadOrders();
}

// MARK DONE
async function markDone(id) {
  await supabase
    .from("order")
    .update({ status: "completed" })
    .eq("id", id);

  loadOrders();
}

// AUTO LOAD
loadOrders();
setInterval(loadOrders, 5000);