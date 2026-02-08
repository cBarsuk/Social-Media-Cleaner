function hideYouTubeContent() {
    var elements = document.querySelectorAll('yt-formatted-string, span');
    for (var i = 0; i < elements.length; i++) {
        var element = elements[i];
        var text = element.textContent.toLowerCase();
        if ((text.includes('просмотр') || text.includes('view')) && /\d/.test(text)) {
            element.style.display = 'none';
        }
    }
    
    // ДОБАВЛЕНО: Скрываем рекомендации на главной странице
    if (window.location.pathname === '/' || window.location.pathname === '/feed') {
        var recommendations = document.querySelector('#contents.ytd-rich-grid-renderer');
        if (recommendations) {
            recommendations.style.display = 'none';
        }
    }
    
    // ДОБАВЛЕНО: Скрываем подписчиков под видео
    var subscriberCount = document.querySelector('#owner-sub-count');
    if (subscriberCount) {
        subscriberCount.style.display = 'none';
    }
    
    // ДОБАВЛЕНО: Скрываем подписчиков на странице канала
    var channelSubscribers = document.querySelector('#subscriber-count');
    if (channelSubscribers) {
        channelSubscribers.style.display = 'none';
    }
    
    // ДОБАВЛЕНО: Скрываем лайки и дизлайки - более агрессивный подход
    var likeSelectors = [
        // Основные кнопки лайков
        '#segmented-like-button',
        '#like-button',
        'ytd-toggle-button-renderer',
        'ytd-segmented-like-dislike-button-renderer',
        '.ytd-menu-renderer.force-icon-button',
        // Счетчики лайков
        '#vote-count-middle',
        '.ytd-video-primary-info-renderer',
        '.ytd-sentiment-bar-renderer',
        // Элементы с текстом лайков
        'yt-formatted-string[aria-label*="лайк"]',
        'yt-formatted-string[aria-label*="like"]',
        'yt-formatted-string[aria-label*="dislike"]',
        'yt-formatted-string[aria-label*="дизлайк"]',
        // Метаданные под видео
        '#metadata-line span',
        '.ytd-video-meta-block',
        // Родительские контейнеры
        '#info-text',
        '#top-level-buttons-computed',
        '#actions-inner'
    ];
    
    likeSelectors.forEach(selector => {
        var elements = document.querySelectorAll(selector);
        for (var i = 0; i < elements.length; i++) {
            elements[i].style.display = 'none';
            elements[i].style.visibility = 'hidden';
            elements[i].style.opacity = '0';
        }
    });
    
    // ДОБАВЛЕНО: Скрываем всю панель действий если нужно
    var actionPanel = document.querySelector('#top-level-buttons-computed');
    if (actionPanel) {
        actionPanel.style.display = 'none';
    }
    
    // ДОБАВЛЕНО: Скрываем метаданные в рекомендациях
    var videoItems = document.querySelectorAll('ytd-video-renderer, ytd-rich-item-renderer');
    for (var i = 0; i < videoItems.length; i++) {
        var metadata = videoItems[i].querySelector('#metadata-line, .metadata');
        if (metadata) {
            metadata.style.display = 'none';
        }
    }
    
    // ДОБАВЛЕНО: Цензура негативных слов в комментариях
    censorNegativeWords();
}

// ДОБАВЛЕНО: Фильтр негативных слов в комментариях
function censorNegativeWords() {
    var badWords = [
        'придурок', 'идиот', 'дурак', 'дебил', 'кретин', 'мудак', 'ублюдок',
        'сволочь', 'подонок', 'хуй', 'пизда', 'ебал', 'ебать', 'блядь',
        'говно', 'дерьмо', 'сука', 'мразь', 'тварь', 'урод', 'чмо',
        'asshole', 'idiot', 'moron', 'fool', 'stupid', 'retard', 'dick',
        'fuck', 'shit', 'bitch', 'bastard', 'cunt', 'whore', 'slut'
    ];
    
    var regex = new RegExp('\\b(' + badWords.join('|') + ')\\w*', 'gi');
    
    var commentElements = document.querySelectorAll('#content-text, yt-formatted-string.comment');
    for (var i = 0; i < commentElements.length; i++) {

var element = commentElements[i];
        var originalText = element.textContent;
        var censoredText = originalText.replace(regex, function(match) {
            return '*'.repeat(match.length);
        });
        
        if (censoredText !== originalText) {
            element.textContent = censoredText;
        }
    }
}

function checkYouTube() {
    chrome.storage.local.get({youtubeEnabled: false}, function(settings) {
        if (settings.youtubeEnabled) {
            hideYouTubeContent();
        }
    });
}

checkYouTube();
setInterval(checkYouTube, 2000);