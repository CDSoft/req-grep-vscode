import * as vscode from 'vscode';
import { findTagInLine, globalSearchQuery } from './tag';

const DEFAULT_TAGS = ['[A-Za-z0-9._-]+'];

export function activate(context: vscode.ExtensionContext): void {
  const disposable = vscode.commands.registerCommand('req-grep.search', async () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      return;
    }
    const position = editor.selection.active;
    const tag = findTagInLine(editor.document.lineAt(position.line).text, position.character);
    if (tag) {
      await vscode.commands.executeCommand('workbench.action.findInFiles', {
        query: tag,
        isRegex: false,
        triggerSearch: true,
      });
      return;
    }
    const tags = vscode.workspace.getConfiguration('req-grep').get<string[]>('tags')
      ?? DEFAULT_TAGS;
    await vscode.commands.executeCommand('workbench.action.findInFiles', {
      query: globalSearchQuery(tags),
      isRegex: true,
      triggerSearch: true,
    });
  });
  context.subscriptions.push(disposable);
}

export function deactivate(): void {}
