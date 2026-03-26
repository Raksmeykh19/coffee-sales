// =============================================
// STOCK / INVENTORY MANAGEMENT
// =============================================
function logStock(itemId, qtyChange, reason) {
  stockLogs.push({
    id: Date.now(),
    date: todayStr(),
    time: nowTime(),
    branch: currentBranch,
    itemId,
    user: currentUser ? currentUser.username : 'system',
    change: qtyChange,
    reason
  });
  saveState();
}

function deductStock(itemId, qty) {
  let m = menu.find(x => x.id === itemId);
  if (!m) return false;

  if (typeof m.stock !== 'object') {
    m.stock = { [currentBranch]: m.stock };
  }
  let currentStock = m.stock[currentBranch] || 0;

  if (currentStock < qty) return false;
  m.stock[currentBranch] = currentStock - qty;
  logStock(itemId, -qty, 'Sale');
  saveState();
  checkLowStock(m);
  return true;
}

function restoreStock(itemId, qty, reason = 'Void/Edit') {
  let m = menu.find(x => x.id === itemId);
  if (!m) return;
  if (typeof m.stock !== 'object') {
    m.stock = { [currentBranch]: m.stock };
  }
  m.stock[currentBranch] = (m.stock[currentBranch] || 0) + qty;
  logStock(itemId, qty, reason);
  saveState();
}

function checkLowStock(item) {
  const s = typeof item.stock === 'object' ? (item.stock[currentBranch] || 0) : item.stock;
  if (s <= 10) {
    showNotification(`⚠️ Low Stock Alert: ${item.name} has only ${s} left!`);
  }
}
