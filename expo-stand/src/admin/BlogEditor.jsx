import { useState } from 'react';
import Editor from 'react-simple-wysiwyg';

export default function BlogEditor({ value, onChange }) {

    function onChange(e) {
        setHtml(e.target.value);
    }

    return (
        <Editor
            value={value}
            onChange={(e) => onChange(e.target.value)}
        />
    );
}