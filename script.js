// DOM Elements
const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');
const attachmentBtn = document.getElementById('attachmentBtn');
const fileInput = document.getElementById('fileInput');
const messagesArea = document.getElementById('messagesArea');
const filePreview = document.getElementById('filePreview');
const sourceLanguage = document.getElementById('sourceLanguage');
const targetLanguage = document.getElementById('targetLanguage');
const swapButton = document.getElementById('swapLanguages');

// Language names mapping
const languageNames = {
    'en': 'English',
    'es': 'Spanish',
    'fr': 'French',
    'de': 'German',
    'it': 'Italian',
    'pt': 'Portuguese',
    'ru': 'Russian',
    'ja': 'Japanese',
    'ko': 'Korean',
    'zh': 'Chinese',
    'ar': 'Arabic',
    'hi': 'Hindi'
};

// File storage
let attachedFiles = [];

// Set default target language
targetLanguage.value = 'es';

// Event Listeners
sendBtn.addEventListener('click', sendMessage);
chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

attachmentBtn.addEventListener('click', () => {
    fileInput.click();
});

fileInput.addEventListener('change', handleFileSelection);

swapButton.addEventListener('click', swapLanguages);

// Auto-resize textarea
chatInput.addEventListener('input', () => {
    chatInput.style.height = 'auto';
    chatInput.style.height = Math.min(chatInput.scrollHeight, 120) + 'px';
});

// Send Message Function
function sendMessage() {
    const message = chatInput.value.trim();
    
    if (message === '' && attachedFiles.length === 0) {
        return;
    }
    
    // Clear welcome message if it exists
    const welcomeMessage = document.querySelector('.welcome-message');
    if (welcomeMessage) {
        welcomeMessage.remove();
    }
    
    // Add user message
    addMessage(message, 'user');
    
    // Clear input
    chatInput.value = '';
    chatInput.style.height = 'auto';
    
    // Clear file preview
    attachedFiles = [];
    filePreview.innerHTML = '';
    
    // Simulate bot response
    setTimeout(() => {
        const sourceCode = sourceLanguage.value;
        const targetCode = targetLanguage.value;
        const sourceName = languageNames[sourceCode];
        const targetName = languageNames[targetCode];
        
        let response = `Your message has been received!`;
        
        if (message) {
            response += `\n\nTranslation Mode: ${sourceName} → ${targetName}\n`;
            response += `Original message: "${message}"\n`;
            response += `(Translation would happen here with a real API)`;
        }
        
        if (attachedFiles.length > 0) {
            response += `\n\nAttached files: ${attachedFiles.length}`;
            attachedFiles.forEach(file => {
                response += `\n• ${file.name}`;
            });
        }
        
        addMessage(response, 'bot');
    }, 800);
}

// Add Message to Chat
function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', sender);
    
    const contentDiv = document.createElement('div');
    contentDiv.classList.add('message-content');
    contentDiv.textContent = text;
    
    messageDiv.appendChild(contentDiv);
    messagesArea.appendChild(messageDiv);
    
    // Scroll to bottom
    messagesArea.scrollTop = messagesArea.scrollHeight;
}

// Handle File Selection
function handleFileSelection(e) {
    const files = Array.from(e.target.files);
    
    files.forEach(file => {
        // Validate file type
        const validTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/gif', 'video/mp4', 'video/webm', 'video/quicktime'];
        
        if (validTypes.includes(file.type) || file.name.match(/\.(pdf|jpg|jpeg|png|gif|mp4|webm|mov)$/i)) {
            attachedFiles.push(file);
            addFilePreview(file);
        } else {
            showError(`File type not supported: ${file.name}`);
        }
    });
    
    // Reset file input
    fileInput.value = '';
}

// Add File Preview
function addFilePreview(file) {
    const fileItem = document.createElement('div');
    fileItem.classList.add('file-item');
    
    const icon = getFileIcon(file.type);
    const fileName = file.name.length > 20 ? file.name.substring(0, 17) + '...' : file.name;
    
    fileItem.innerHTML = `
        <span>${icon} ${fileName}</span>
        <button class="file-remove" onclick="removeFile('${file.name}')" title="Remove file">✕</button>
    `;
    
    filePreview.appendChild(fileItem);
}

// Remove File
function removeFile(fileName) {
    attachedFiles = attachedFiles.filter(f => f.name !== fileName);
    
    const fileItems = document.querySelectorAll('.file-item');
    fileItems.forEach(item => {
        if (item.textContent.includes(fileName)) {
            item.remove();
        }
    });
}

// Get File Icon
function getFileIcon(fileType) {
    if (fileType.includes('pdf')) return '📄';
    if (fileType.includes('image')) return '🖼️';
    if (fileType.includes('video')) return '🎬';
    return '📎';
}

// Swap Languages
function swapLanguages() {
    const temp = sourceLanguage.value;
    sourceLanguage.value = targetLanguage.value;
    targetLanguage.value = temp;
}

// Show Error
function showError(message) {
    addMessage(`⚠️ Error: ${message}`, 'bot');
}

// Initialize app
function initializeApp() {
    console.log('ChatVerse initialized successfully!');
    console.log('Supported file types: PDF, JPG, PNG, GIF, MP4, WebM, MOV');
    console.log('Translation languages: 12 languages available');
}