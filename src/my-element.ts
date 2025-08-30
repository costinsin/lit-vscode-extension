import { html, css, LitElement } from "lit";
import { customElement } from "lit/decorators.js";

import "@vscode-elements/elements";

@customElement("my-element")
export class MyElement extends LitElement {
    static styles = css`
        :host {
            display: block;
            border: solid 1px gray;
            padding: 16px;
            max-width: 800px;
        }
    `;

    render() {
        return html`
            <vscode-radio-group label="Horizontal Radio Group" variant="horizontal">
                <vscode-radio label="Lorem" name="horizontal-example"></vscode-radio>
                <vscode-radio label="Ipsum" name="horizontal-example"></vscode-radio>
                <vscode-radio label="Dolor" name="horizontal-example" checked></vscode-radio>
            </vscode-radio-group>
        `;
    }
}
