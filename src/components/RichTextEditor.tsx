import React, { useState } from 'react';
import { EditorState, convertToRaw } from 'draft-js';
import { Editor } from 'react-draft-wysiwyg';
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';
import { useDispatch } from 'react-redux';
import { submitContent } from '../redux/actions';

const RichTextEditor: React.FC = () => {
  const [editorState, setEditorState] = useState(EditorState.createEmpty());
  const dispatch = useDispatch();

  const handleEditorChange = (state: EditorState) => {
    setEditorState(state);
  };

  const handleSubmit = () => {
    const content = convertToRaw(editorState.getCurrentContent());
    dispatch(submitContent(content));
  };

  return (
    <div aria-label="Rich Text Editor">
      <Editor
        editorState={editorState}
        wrapperClassName="demo-wrapper"
        editorClassName="demo-editor"
        onEditorStateChange={handleEditorChange}
      />
      <button onClick={handleSubmit} className="bg-blue-500 text-white rounded mt-2 p-2">
        Submit
      </button>
    </div>
  );
};

export default RichTextEditor;
