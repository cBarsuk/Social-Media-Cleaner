document.addEventListener('DOMContentLoaded', function() {
    loadSettings();
    
    document.getElementById('youtubeToggle').addEventListener('change', function() {
        saveSetting('youtubeEnabled', this.checked);
    });
    
    document.getElementById('vkToggle').addEventListener('change', function() {
        saveSetting('vkEnabled', this.checked);
    });
    
    document.getElementById('rutubeToggle').addEventListener('change', function() {
        saveSetting('rutubeEnabled', this.checked);
    });
});

function loadSettings() {
    chrome.storage.local.get({
        youtubeEnabled: false,
        vkEnabled: false,
        rutubeEnabled: false
    }, function(settings) {
        document.getElementById('youtubeToggle').checked = settings.youtubeEnabled;
        document.getElementById('vkToggle').checked = settings.vkEnabled;
        document.getElementById('rutubeToggle').checked = settings.rutubeEnabled;
        updateStatus(settings);
    });
}

function saveSetting(key, value) {
    var data = {};
    data[key] = value;
    chrome.storage.local.set(data, function() {
        chrome.storage.local.get(['youtubeEnabled', 'vkEnabled', 'rutubeEnabled'], updateStatus);
    });
}

function updateStatus(settings) {
    document.getElementById('youtubeStatus').textContent = settings.youtubeEnabled ? '✅ Вкл' : '❌ Выкл';
    document.getElementById('vkStatus').textContent = settings.vkEnabled ? '✅ Вкл' : '❌ Выкл';
    document.getElementById('rutubeStatus').textContent = settings.rutubeEnabled ? '✅ Вкл' : '❌ Выкл';
}