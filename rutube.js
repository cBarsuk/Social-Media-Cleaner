function hideRutubeContent() {
    // 1. Скрываем просмотры
    var viewElements = document.querySelectorAll('.video-card-meta-views, .video-meta-views, [class*="views"]');
    for (var i = 0; i < viewElements.length; i++) {
        viewElements[i].style.display = 'none';
    }
    
    // 2. Скрываем лайки
    var likeElements = document.querySelectorAll('.video-card-meta-likes, .video-meta-likes, [class*="like"]');
    for (var i = 0; i < likeElements.length; i++) {
        likeElements[i].style.display = 'none';
    }
    
    // 3. Скрываем подписчиков
    var subscriberElements = document.querySelectorAll('.channel-subscribers, .profile-subscribers, [class*="subscriber"]');
    for (var i = 0; i < subscriberElements.length; i++) {
        subscriberElements[i].style.display = 'none';
    }
    
    // 4. Скрываем рекомендации на главной
    if (window.location.pathname === '/' || window.location.pathname === '/feed') {
        var recommendations = document.querySelector('.content-recommendations, .recommendations-block');
        if (recommendations) {
            recommendations.style.display = 'none';
        }
    }
    
    // 5. Скрываем комментарии (опционально)
    var comments = document.querySelector('.comments-block, .video-comments');
    if (comments) {
        // Раскомментируйте если хотите скрыть комментарии:
        // comments.style.display = 'none';
    }
}

function checkRutube() {
    chrome.storage.local.get({rutubeEnabled: false}, function(settings) {
        if (settings.rutubeEnabled) {
            hideRutubeContent();
        }
    });
}

checkRutube();
setInterval(checkRutube, 3000);