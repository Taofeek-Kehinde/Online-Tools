import React, { useState, useEffect,  } from 'react';
import './App.css';

const App: React.FC = () => {
  const [activeTool, setActiveTool] = useState<string>('password-generator');
  const [showAd] = useState<boolean>(true);

  const tools = [
    { id: 'password-generator', name: 'Password Generator', icon: '🔐' },
    { id: 'image-compressor', name: 'Image Compressor', icon: '🖼️' },
    { id: 'text-case-converter', name: 'Text Case Converter', icon: '📝' },
    { id: 'word-counter', name: 'Word Counter', icon: '📊' },
    { id: 'json-formatter', name: 'JSON Formatter', icon: '{}' },
  ];

  return (
    <div className="app">
      <Header />
      <div className="main-container">
        <Sidebar 
          tools={tools} 
          activeTool={activeTool} 
          setActiveTool={setActiveTool}
        />
        <div className="content-area">
          {showAd && <AdBanner />}
          
          <div className="tool-container">
            {activeTool === 'password-generator' && <PasswordGenerator />}
            {activeTool === 'image-compressor' && <ImageCompressor />}
            {activeTool === 'text-case-converter' && <TextCaseConverter />}
            {activeTool === 'word-counter' && <WordCounter />}
            {activeTool === 'json-formatter' && <JSONFormatter />}
          </div>
          
          <AffiliateSection />
        </div>
      </div>
      <Footer />
    </div>
  );
};

// Header Component
const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="logo"> Tool Master Pro</h1>
        <p className="tagline">Free online tools for developers & creators</p>
      </div>
    </header>
  );
};

// Sidebar Component
interface SidebarProps {
  tools: { id: string, name: string, icon: string }[];
  activeTool: string;
  setActiveTool: (tool: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ tools, activeTool, setActiveTool }) => {
  return (
    <div className="sidebar">
      <h3 className="sidebar-title">Available Tools</h3>
      <nav className="tool-nav">
        {tools.map(tool => (
          <button
            key={tool.id}
            className={`tool-nav-btn ${activeTool === tool.id ? 'active' : ''}`}
            onClick={() => setActiveTool(tool.id)}
          >
            <span className="tool-icon">{tool.icon}</span>
            <span className="tool-name">{tool.name}</span>
          </button>
        ))}
      </nav>
      <div className="ad-sidebar">
        <p className="ad-label">Advertisement</p>
        <div className="ad-placeholder">
          <p>Google AdSense</p>
          <small>Ad would be displayed here</small>
        </div>
      </div>
    </div>
  );
};

// Ad Banner Component (simulating Google AdSense)
const AdBanner: React.FC = () => {
  return (
    <div className="ad-banner">
      <div className="ad-content">
        <p className="ad-label">Sponsored Ad</p>
        <div className="ad-display">
          <div className="ad-text">
            <h4>Premium Hosting - 50% Off</h4>
            <p>Get the best hosting for your website with our affiliate link!</p>
            <button className="ad-btn">Learn More</button>
          </div>
        </div>
        <button className="close-ad" onClick={() => {}}>×</button>
      </div>
    </div>
  );
};

// Password Generator Component
const PasswordGenerator: React.FC = () => {
  const [password, setPassword] = useState<string>('');
  const [length, setLength] = useState<number>(12);
  const [includeUppercase, setIncludeUppercase] = useState<boolean>(true);
  const [includeLowercase, setIncludeLowercase] = useState<boolean>(true);
  const [includeNumbers, setIncludeNumbers] = useState<boolean>(true);
  const [includeSymbols, setIncludeSymbols] = useState<boolean>(true);

  const generatePassword = () => {
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';
    
    let characterPool = '';
    if (includeUppercase) characterPool += uppercase;
    if (includeLowercase) characterPool += lowercase;
    if (includeNumbers) characterPool += numbers;
    if (includeSymbols) characterPool += symbols;
    
    if (characterPool.length === 0) {
      alert('Please select at least one character type');
      return;
    }
    
    let generatedPassword = '';
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * characterPool.length);
      generatedPassword += characterPool[randomIndex];
    }
    
    setPassword(generatedPassword);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(password);
    alert('Password copied to clipboard!');
  };

  useEffect(() => {
    generatePassword();
  }, []);

  return (
    <div className="tool-card">
      <h2 className="tool-title">🔐 Password Generator</h2>
      <div className="password-display">
        <input 
          type="text" 
          value={password} 
          readOnly 
          className="password-input"
        />
        <button className="copy-btn" onClick={copyToClipboard}>Copy</button>
      </div>
      
      <div className="password-options">
        <div className="option-row">
          <label>Password Length: {length}</label>
          <input 
            type="range" 
            min="6" 
            max="32" 
            value={length} 
            onChange={(e) => setLength(parseInt(e.target.value))}
            className="length-slider"
          />
        </div>
        
        <div className="option-row">
          <label>
            <input 
              type="checkbox" 
              checked={includeUppercase} 
              onChange={() => setIncludeUppercase(!includeUppercase)}
            />
            Include Uppercase Letters
          </label>
        </div>
        
        <div className="option-row">
          <label>
            <input 
              type="checkbox" 
              checked={includeLowercase} 
              onChange={() => setIncludeLowercase(!includeLowercase)}
            />
            Include Lowercase Letters
          </label>
        </div>
        
        <div className="option-row">
          <label>
            <input 
              type="checkbox" 
              checked={includeNumbers} 
              onChange={() => setIncludeNumbers(!includeNumbers)}
            />
            Include Numbers
          </label>
        </div>
        
        <div className="option-row">
          <label>
            <input 
              type="checkbox" 
              checked={includeSymbols} 
              onChange={() => setIncludeSymbols(!includeSymbols)}
            />
            Include Symbols
          </label>
        </div>
      </div>
      
      <button className="generate-btn" onClick={generatePassword}>
        Generate New Password
      </button>
    </div>
  );
};

// Image Compressor Component
const ImageCompressor: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [compressedImage, setCompressedImage] = useState<string | null>(null);
  const [quality, setQuality] = useState<number>(70);
  const [fileName, setFileName] = useState<string>('');
  const [originalSize, setOriginalSize] = useState<number>(0);
  const [compressedSize, setCompressedSize] = useState<number>(0);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    setFileName(file.name);
    setOriginalSize(file.size);
    
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setOriginalImage(result);
      compressImage(result, quality);
    };
    reader.readAsDataURL(file);
  };

  const compressImage = (imageSrc: string, quality: number) => {
    const img = new Image();
    img.src = imageSrc;
    
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      canvas.width = img.width;
      canvas.height = img.height;
      
      if (ctx) {
        ctx.drawImage(img, 0, 0);
        const compressedDataUrl = canvas.toDataURL('image/jpeg', quality / 100);
        setCompressedImage(compressedDataUrl);
        
        // Calculate compressed size
        const base64Length = compressedDataUrl.length - 'data:image/jpeg;base64,'.length;
        const sizeInBytes = Math.ceil(base64Length * 3 / 4);
        setCompressedSize(sizeInBytes);
      }
    };
  };

  const handleQualityChange = (newQuality: number) => {
    setQuality(newQuality);
    if (originalImage) {
      compressImage(originalImage, newQuality);
    }
  };

  const downloadCompressedImage = () => {
    if (!compressedImage) return;
    
    const link = document.createElement('a');
    link.href = compressedImage;
    link.download = `compressed_${fileName}`;
    link.click();
  };

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="tool-card">
      <h2 className="tool-title">🖼️ Image Compressor</h2>
      
      <div className="upload-area">
        <input 
          type="file" 
          accept="image/*" 
          onChange={handleImageUpload} 
          id="image-upload"
          className="file-input"
        />
        <label htmlFor="image-upload" className="upload-label">
          <div className="upload-icon">📁</div>
          <p>Click to upload an image</p>
          <p className="upload-subtext">PNG, JPG, WEBP up to 5MB</p>
        </label>
      </div>
      
      {originalImage && (
        <>
          <div className="image-comparison">
            <div className="image-box">
              <h4>Original</h4>
              <img src={originalImage} alt="Original" className="preview-image" />
              <p>Size: {formatBytes(originalSize)}</p>
            </div>
            
            <div className="image-box">
              <h4>Compressed</h4>
              <img src={compressedImage || originalImage} alt="Compressed" className="preview-image" />
              <p>Size: {formatBytes(compressedSize)}</p>
              <p>Reduction: {originalSize > 0 ? ((1 - compressedSize / originalSize) * 100).toFixed(1) : 0}%</p>
            </div>
          </div>
          
          <div className="compression-controls">
            <label>Compression Quality: {quality}%</label>
            <input 
              type="range" 
              min="10" 
              max="95" 
              value={quality} 
              onChange={(e) => handleQualityChange(parseInt(e.target.value))}
              className="quality-slider"
            />
          </div>
          
          <button 
            className="download-btn" 
            onClick={downloadCompressedImage}
            disabled={!compressedImage}
          >
            Download Compressed Image
          </button>
        </>
      )}
    </div>
  );
};

// Text Case Converter Component
const TextCaseConverter: React.FC = () => {
  const [inputText, setInputText] = useState<string>('');
  const [outputText, setOutputText] = useState<string>('');
  const [activeCase, setActiveCase] = useState<string>('sentence');

  const convertText = (text: string, caseType: string) => {
    switch(caseType) {
      case 'upper':
        return text.toUpperCase();
      case 'lower':
        return text.toLowerCase();
      case 'title':
        return text.toLowerCase().replace(/\b\w/g, char => char.toUpperCase());
      case 'sentence':
        return text.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g, char => char.toUpperCase());
      case 'camel':
        return text.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (_, chr) => chr.toUpperCase());
      case 'pascal':
        return text.replace(/(\w)(\w*)/g, (_, first, rest) => first.toUpperCase() + rest.toLowerCase());
      case 'snake':
        return text.toLowerCase().replace(/\s+/g, '_');
      case 'kebab':
        return text.toLowerCase().replace(/\s+/g, '-');
      default:
        return text;
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    setInputText(text);
    setOutputText(convertText(text, activeCase));
  };

  const handleCaseChange = (caseType: string) => {
    setActiveCase(caseType);
    setOutputText(convertText(inputText, caseType));
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(outputText);
    alert('Converted text copied to clipboard!');
  };

  const caseTypes = [
    { id: 'sentence', name: 'Sentence Case' },
    { id: 'upper', name: 'UPPER CASE' },
    { id: 'lower', name: 'lower case' },
    { id: 'title', name: 'Title Case' },
    { id: 'camel', name: 'camelCase' },
    { id: 'pascal', name: 'PascalCase' },
    { id: 'snake', name: 'snake_case' },
    { id: 'kebab', name: 'kebab-case' },
  ];

  return (
    <div className="tool-card">
      <h2 className="tool-title">📝 Text Case Converter</h2>
      
      <div className="case-buttons">
        {caseTypes.map(caseType => (
          <button
            key={caseType.id}
            className={`case-btn ${activeCase === caseType.id ? 'active' : ''}`}
            onClick={() => handleCaseChange(caseType.id)}
          >
            {caseType.name}
          </button>
        ))}
      </div>
      
      <div className="text-converter">
        <div className="text-area-container">
          <h4>Input Text</h4>
          <textarea 
            value={inputText} 
            onChange={handleInputChange}
            placeholder="Enter text to convert..."
            className="text-input"
            rows={6}
          />
        </div>
        
        <div className="text-area-container">
          <div className="text-area-header">
            <h4>Converted Text</h4>
            <button className="copy-btn" onClick={copyToClipboard}>Copy</button>
          </div>
          <textarea 
            value={outputText} 
            readOnly
            className="text-output"
            rows={6}
          />
        </div>
      </div>
    </div>
  );
};

// Word Counter Component
const WordCounter: React.FC = () => {
  const [text, setText] = useState<string>('');

  const countWords = (text: string) => {
    return text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
  };

  const countCharacters = (text: string) => {
    return text.length;
  };

  const countCharactersNoSpaces = (text: string) => {
    return text.replace(/\s/g, '').length;
  };

  const countSentences = (text: string) => {
    return text.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
  };

  const countParagraphs = (text: string) => {
    return text.split(/\n+/).filter(p => p.trim().length > 0).length;
  };

  const clearText = () => {
    setText('');
  };

  return (
    <div className="tool-card">
      <h2 className="tool-title">📊 Word Counter</h2>
      
      <div className="counter-stats">
        <div className="stat-box">
          <h3>{countWords(text)}</h3>
          <p>Words</p>
        </div>
        <div className="stat-box">
          <h3>{countCharacters(text)}</h3>
          <p>Characters</p>
        </div>
        <div className="stat-box">
          <h3>{countCharactersNoSpaces(text)}</h3>
          <p>Characters (no spaces)</p>
        </div>
        <div className="stat-box">
          <h3>{countSentences(text)}</h3>
          <p>Sentences</p>
        </div>
        <div className="stat-box">
          <h3>{countParagraphs(text)}</h3>
          <p>Paragraphs</p>
        </div>
      </div>
      
      <div className="text-counter-area">
        <div className="text-counter-header">
          <h4>Enter your text below</h4>
          <button className="clear-btn" onClick={clearText}>Clear</button>
        </div>
        <textarea 
          value={text} 
          onChange={(e) => setText(e.target.value)}
          placeholder="Start typing or paste your text here..."
          className="counter-textarea"
          rows={8}
        />
      </div>
      
      <div className="reading-time">
        <h4>Reading Time</h4>
        <div className="time-cards">
          <div className="time-card">
            <h4>{(countWords(text) / 200).toFixed(1)} min</h4>
            <p>Average speed (200 WPM)</p>
          </div>
          <div className="time-card">
            <h4>{(countWords(text) / 250).toFixed(1)} min</h4>
            <p>Fast speed (250 WPM)</p>
          </div>
          <div className="time-card">
            <h4>{(countWords(text) / 300).toFixed(1)} min</h4>
            <p>Professional speed (300 WPM)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// JSON Formatter Component
const JSONFormatter: React.FC = () => {
  const [inputJSON, setInputJSON] = useState<string>('');
  const [formattedJSON, setFormattedJSON] = useState<string>('');
  const [isValid, setIsValid] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const formatJSON = () => {
    try {
      if (inputJSON.trim() === '') {
        setFormattedJSON('');
        setIsValid(true);
        return;
      }
      
      const parsed = JSON.parse(inputJSON);
      const formatted = JSON.stringify(parsed, null, 2);
      setFormattedJSON(formatted);
      setIsValid(true);
      setErrorMessage('');
    } catch (error) {
      setIsValid(false);
      setErrorMessage((error as Error).message);
      setFormattedJSON('');
    }
  };

  const minifyJSON = () => {
    try {
      if (inputJSON.trim() === '') return;
      
      const parsed = JSON.parse(inputJSON);
      const minified = JSON.stringify(parsed);
      setFormattedJSON(minified);
      setIsValid(true);
      setErrorMessage('');
    } catch (error) {
      setIsValid(false);
      setErrorMessage((error as Error).message);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(formattedJSON);
    alert('JSON copied to clipboard!');
  };

  const clearAll = () => {
    setInputJSON('');
    setFormattedJSON('');
    setIsValid(true);
    setErrorMessage('');
  };

  useEffect(() => {
    formatJSON();
  }, [inputJSON]);

  return (
    <div className="tool-card">
      <h2 className="tool-title">{} JSON Formatter</h2>
      
      <div className="json-actions">
        <button className="json-btn" onClick={formatJSON}>Format</button>
        <button className="json-btn" onClick={minifyJSON}>Minify</button>
        <button className="json-btn" onClick={copyToClipboard} disabled={!formattedJSON}>
          Copy
        </button>
        <button className="json-btn clear" onClick={clearAll}>Clear</button>
      </div>
      
      <div className="json-container">
        <div className="json-input-area">
          <h4>Input JSON</h4>
          <textarea 
            value={inputJSON} 
            onChange={(e) => setInputJSON(e.target.value)}
            placeholder='{"example": "Enter your JSON here"}'
            className={`json-textarea ${!isValid ? 'error' : ''}`}
            rows={10}
          />
          {!isValid && (
            <div className="error-message">
              Invalid JSON: {errorMessage}
            </div>
          )}
        </div>
        
        <div className="json-output-area">
          <div className="json-output-header">
            <h4>Formatted JSON</h4>
            <div className="json-stats">
              {formattedJSON && (
                <>
                  <span>Length: {formattedJSON.length} chars</span>
                  <span>Lines: {formattedJSON.split('\n').length}</span>
                </>
              )}
            </div>
          </div>
          <pre className="json-output">
            {formattedJSON || 'Formatted JSON will appear here...'}
          </pre>
        </div>
      </div>
    </div>
  );
};

// Affiliate Section Component
const AffiliateSection: React.FC = () => {
  const affiliateProducts = [
    {
      name: "Hosting Provider",
      description: "Get reliable hosting with 99.9% uptime guarantee",
      discount: "50% OFF",
      link: "#",
      color: "blue"
    },
    {
      name: "Domain Registrar",
      description: "Register your perfect domain name today",
      discount: "FREE WHOIS",
      link: "#",
      color: "green"
    },
    {
      name: "SSL Certificate",
      description: "Secure your website with trusted SSL",
      discount: "SAVE 30%",
      link: "#",
      color: "purple"
    },
    {
      name: "Website Builder",
      description: "Drag-and-drop builder for easy website creation",
      discount: "1 MONTH FREE",
      link: "#",
      color: "orange"
    }
  ];

  return (
    <div className="affiliate-section">
      <h3>💰 Recommended Services (Affiliate Links)</h3>
      <div className="affiliate-grid">
        {affiliateProducts.map((product, index) => (
          <div className={`affiliate-card ${product.color}`} key={index}>
            <div className="affiliate-content">
              <h4>{product.name}</h4>
              <p>{product.description}</p>
              <div className="discount-badge">{product.discount}</div>
              <button className="affiliate-btn">Get Deal</button>
            </div>
          </div>
        ))}
      </div>
      <p className="affiliate-note">We may earn a commission when you purchase through our links. This helps support the site.</p>
    </div>
  );
};

// Footer Component
const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3> Tool Master Pro</h3>
          <p>Free online tools for developers, designers, and content creators.</p>
        </div>
        <div className="footer-section">
          <h4>Tools</h4>
          <ul>
            <li>Password Generator</li>
            <li>Image Compressor</li>
            <li>Text Case Converter</li>
            <li>Word Counter</li>
            <li>JSON Formatter</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Monetization</h4>
          <p>This site is monetized with Google AdSense and affiliate links.</p>
          <div className="footer-ad">
            <p>Ad Space Available</p>
            <small>Contact for advertising</small>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Tool Master Pro. All tools are free to use.</p>
      </div>
    </footer>
  );
};

export default App;