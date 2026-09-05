import Button from "../components/Button";
import MonacoEditor from "../components/MonacoEditor";
import '../styles/codeEditorPageStyle.css'
export default function CodeEditorPage(){
    return(
        <div className="editor-page">
            <div className="users-section">
                <div className="users">
                    <div>User-1</div>
                    {/* <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div> */}
                </div>
                
                <div><Button text="Share" /></div>
            </div>
            <div className="code-editor"><MonacoEditor /></div>
        </div>
    )
}