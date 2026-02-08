function hideVKContent() {
    // 1. Скрываем лайки, комментарии, репосты везде (рабочая часть)
    var allElements = document.querySelectorAll('[class*="like"], [class*="comment"], [class*="share"], [class*="repost"]');
    for (var i = 0; i < allElements.length; i++) {
        allElements[i].style.display = 'none';
    }
    
    // 2. Скрываем счетчики (цифры)
    var allSpans = document.querySelectorAll('span');
    for (var i = 0; i < allSpans.length; i++) {
        var text = allSpans[i].textContent.trim();
        if (/^[\d.,KМkм]+$/.test(text)) {
            allSpans[i].style.display = 'none';
        }
    }
    
    // 3. НОВОЕ: Скрываем посты на главной странице
    if (window.location.pathname === '/' || window.location.pathname === '/feed') {
        // Скрываем все посты
        var posts = document.querySelectorAll('.wall_item, .post, .feed_row, ._post');
        for (var i = 0; i < posts.length; i++) {
            posts[i].style.display = 'none';
        }
        
        // Скрываем контейнер ленты
        var feedContainer = document.querySelector('#feed_rows, .feed_wall, .Feed');
        if (feedContainer) {
            feedContainer.style.display = 'none';
        }
        
        // Скрываем блоки рекомендаций
        var recommendations = document.querySelectorAll('.feed_recommended, .RecommendationsWidget');
        for (var i = 0; i < recommendations.length; i++) {
            recommendations[i].style.display = 'none';
        }
        
        // Скрываем "новости" и "ленту"
        var newsFeed = document.querySelector('.page_post, .page_block');
        if (newsFeed) {
            newsFeed.style.display = 'none';
        }
    }
}

function checkVK() {
    chrome.storage.local.get({vkEnabled: false}, function(settings) {
        if (settings.vkEnabled) {
            hideVKContent();
        }
    });
}

setTimeout(checkVK, 1000);
setInterval(checkVK, 2000);
window.addEventListener('scroll', function() {
    setTimeout(checkVK, 300);
});