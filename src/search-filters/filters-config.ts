import * as vscode from 'vscode';

export type ListKey = 'include' | 'exclude';
export type Patterns = Record<string, boolean>;

const SECTION = 'searchFilters';
/** Changes closer than this are reported as one (e.g. a swap writes both lists). */
const DEBOUNCE_MS = 50;

/** Reads and writes the `searchFilters.*` settings. */
export class FiltersConfig implements vscode.Disposable {
	private readonly emitter = new vscode.EventEmitter<void>();

	/**
	 * Fires on any change of `searchFilters.*`: from the view or from a manual settings edit.
	 * Debounced: a burst of changes fires once, after the last one.
	 */
	readonly onDidChange = this.emitter.event;

	private timer: NodeJS.Timeout | undefined;

	private readonly subscription = vscode.workspace.onDidChangeConfiguration(e => {
		if (e.affectsConfiguration(SECTION)) {
			clearTimeout(this.timer);
			this.timer = setTimeout(() => this.emitter.fire(), DEBOUNCE_MS);
		}
	});

	/**
	 * Reads the value from the same level `set()` writes to. `get()` would return object settings
	 * merged across user/workspace levels, so a pattern from user settings could never be removed.
	 */
	get(key: ListKey): Patterns {
		const values = vscode.workspace.getConfiguration(SECTION).inspect<Patterns>(key);
		const value = this.target === vscode.ConfigurationTarget.Workspace
			? values?.workspaceValue
			: values?.globalValue;
		return value ?? {};
	}

	set(key: ListKey, value: Patterns): Thenable<void> {
		return vscode.workspace.getConfiguration(SECTION).update(key, value, this.target);
	}

	/** `*.code-workspace` or `.vscode/settings.json`; user settings when no folder is open. */
	private get target(): vscode.ConfigurationTarget {
		return vscode.workspace.workspaceFolders
			? vscode.ConfigurationTarget.Workspace
			: vscode.ConfigurationTarget.Global;
	}

	dispose(): void {
		clearTimeout(this.timer);
		this.subscription.dispose();
		this.emitter.dispose();
	}
}
