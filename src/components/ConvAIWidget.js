import React, { useEffect, useState } from 'react';

const ConvAIWidget = () => {
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [widgetMounted, setWidgetMounted] = useState(false);

  useEffect(() => {
    // Check if script is already loaded
    const existingScript = document.querySelector('script[src="https://unpkg.com/@elevenlabs/convai-widget-embed"]');
    
    if (existingScript) {
      // Script already exists, just create the widget
      createWidget();
      return;
    }

    // Load the ElevenLabs ConvAI script dynamically
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/@elevenlabs/convai-widget-embed';
    script.async = true;
    script.type = 'text/javascript';
    
    // Handle script load success
    script.onload = () => {
      setScriptLoaded(true);
      createWidget();
    };
    
    // Handle script load error
    script.onerror = (error) => {
      console.error('Failed to load ElevenLabs ConvAI script:', error);
    };
    
    // Add the script to the document head instead of body
    document.head.appendChild(script);
    
    // Cleanup function
    return () => {
      // Remove the widget
      removeWidget();
    };
  }, []);

  const createWidget = () => {
    // Remove any existing widget first
    removeWidget();
    
    // Create the widget element
    const widget = document.createElement('elevenlabs-convai');
    widget.setAttribute('agent-id', 'agent_7301k723t38vf95t9f1jmpd6vws6');
    widget.id = 'swasth-convai-widget';
    
    // Add the widget to the body
    document.body.appendChild(widget);
    setWidgetMounted(true);
  };

  const removeWidget = () => {
    const existingWidget = document.getElementById('swasth-convai-widget');
    if (existingWidget) {
      existingWidget.remove();
      setWidgetMounted(false);
    }
  };

  return null; // This component doesn't render anything visible itself
};

export default ConvAIWidget;
