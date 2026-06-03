import MDEditor from "@uiw/react-md-editor";

const MarkdownPreview = ({ source, className }) => {
  return <MDEditor.Markdown source={source} className={className} />;
};

export default MarkdownPreview;
