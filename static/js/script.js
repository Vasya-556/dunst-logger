const select = document.getElementById("session-select");
const container = document.getElementById("notifications");
const seconds = 5;
const interval = seconds * 1000;
let currentNotifications = [];
let currentAscendingOrder = false;
let currentSortingField = "App name";
const urgencyMap = {
    critical: 1,
    normal: 2,
    low: 3,
}
let searchingValue = "";

fetch("/json-list")
    .then(res => res.json())
    .then(files => {
        files.forEach(f => {
            const sessionName = f.split("/")[1];
            const option = document.createElement("option");
            option.value = f;
            option.textContent = sessionName;
            select.appendChild(option);
        });
    });

const updateNotifications = () => {
    const file = select.value;
    if (!file) return;

    fetch(`/get-json/${file}`)
        .then(res => res.json())
        .then(data => {
            currentNotifications = data;
            if (currentSortingField === "App name"){
                currentNotifications = data.sort((a,b) => currentAscendingOrder? a.appname.data.localeCompare(b.appname.data) : b.appname.data.localeCompare(a.appname.data))
            }
            else if (currentSortingField === "Urgency"){
                currentNotifications = data.sort((a, b) => {
                    const aUrgency = urgencyMap[a.urgency?.data?.toLowerCase()] || 2; 
                    const bUrgency = urgencyMap[b.urgency?.data?.toLowerCase()] || 2;
                    return currentAscendingOrder ? aUrgency - bUrgency : bUrgency - aUrgency;
                });
            }
            else if (currentSortingField === "TimeStamp"){
                const nowMs = Date.now();
                const x11Now = Math.max(...data.map(n => n.timestamp?.data || 0));

                currentNotifications = data.sort((a, b) => {
                    const aWallClock = nowMs - (x11Now - (a.timestamp?.data || 0));
                    const bWallClock = nowMs - (x11Now - (b.timestamp?.data || 0));
                    return currentAscendingOrder ? aWallClock - bWallClock : bWallClock - aWallClock;
                });
            }
            let filtered = currentNotifications.filter((a) => a.appname.data.toLowerCase().includes(searchingValue) || a.message.data.toLowerCase().includes(searchingValue))
            renderNotifications(filtered)
        });
}

const renderNotifications = (notifications) => {
    container.innerHTML = "";
    
    notifications.forEach(notif => {
        const div = document.createElement("div");

        const urgency = notif.urgency?.data?.toLowerCase() || "normal";
        if (urgency === "low") div.className = "notification-card notification-low";
        else if (urgency === "critical") div.className = "notification-card notification-critical";
        else div.className = "notification-card notification-normal";

        const urls = notif.urls?.data || "";
        const urlsHtml = urls 
            ? urls.split(" ").map(u => `<a href="${u}" target="_blank">${u}</a>`).join("<br>")
            : "";

        const date = new Date((notif.time?.data || 0) * 1000);
        const formattedDate = `${date.getDate().toString().padStart(2, "0")}-${(date.getMonth()+1).toString().padStart(2,"0")}-${date.getFullYear()} \t ${date.getHours().toString().padStart(2,"0")}:${date.getMinutes().toString().padStart(2,"0")}`;
        
        div.innerHTML = `
            <strong>App name: </strong> ${notif.appname?.data || ""}<br><br>
            <span>${notif.message?.data || ""}</span><br><br>
            <span>Urgency: ${notif.urgency?.data || ""}</span><br><br>
            <span>Time: ${formattedDate}</span>
            ${urlsHtml ? "<br><br><strong>Links:</strong><br>" + urlsHtml : ""}
        `;
        container.appendChild(div);
    });
};

select.addEventListener("change", updateNotifications);

setInterval(() => {
    updateNotifications();
}, interval)

const changeSortFieldName = (th) => {
    const fieldName = th.textContent.trim();
    console.log(fieldName)
    currentSortingField = fieldName;
    updateNotifications();
}

const changeAscendingOrder = (checkbox) => {
    const icon = document.getElementById('order-icon');
    const upSrc = icon.dataset.up;
    const downSrc = icon.dataset.down;
    icon.src = checkbox.checked ? downSrc : upSrc;

    currentAscendingOrder = checkbox.checked;
    updateNotifications();
}

const debounce = (fn, delay = 1000) => {
    let timerId = null;
    return (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
};

const debounceUpdate = debounce(updateNotifications, 200);

const searchTrigger = (text) => {
    searchingValue = text.value.toLowerCase();
    debounceUpdate()
};