import Icon from '../../icons/Icon';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import { GROCERY, PERSONA } from '../../data/mockData';
import { fmtRs } from '../../utils/format';

function GroItemRow({ group, it, checked, onToggle }) {
  return (
    <div className={`gro-item${checked ? ' checked' : ''}`}>
      <button
        className={`gro-check${checked ? ' on' : ''}`}
        aria-label={`${checked ? 'Uncheck' : 'Check off'} ${it.name}`}
        onClick={onToggle}
      >
        <Icon name="i-check" />
      </button>
      <div className="grow">
        <div className="gi-name">{it.name}</div>
        <div className="gi-qty">{it.qty}</div>
      </div>
      <div className="gi-price tabular">{fmtRs(it.price)}</div>
    </div>
  );
}

function groceryFlatItems() {
  const out = [];
  GROCERY.forEach((grp) => grp.items.forEach((it) => out.push({ group: grp.name, icon: grp.icon, item: it })));
  out.sort((a, b) => a.item.name.localeCompare(b.item.name));
  return out;
}

export default function Grocery() {
  const { groceryChecked, toggleGroceryItem, groceryView, setGroceryView } = useApp();
  const toast = useToast();

  const allItems = [];
  GROCERY.forEach((g) => g.items.forEach((it) => allItems.push({ group: g.name, item: it })));
  const subtotal = allItems.reduce((s, x) => s + x.item.price, 0);
  const checkedSum = allItems.reduce((s, x) => {
    const k = `${x.group}::${x.item.name}`;
    return s + (groceryChecked[k] ? x.item.price : 0);
  }, 0);
  const toBuy = subtotal - checkedSum;
  const weeklyBudget = PERSONA.budget * 7;
  const underBy = weeklyBudget - subtotal;
  const remainingCount = allItems.filter((x) => !groceryChecked[`${x.group}::${x.item.name}`]).length;

  return (
    <>
      <div className="screen-head">
        <div>
          <h1>Grocery List</h1>
          <p className="sh-sub">Generated automatically from this week's meal plan.</p>
        </div>
        <div className="segmented" style={{ width: 220 }}>
          <button className={groceryView === 'category' ? 'active' : ''} onClick={() => setGroceryView('category')}>By Category</button>
          <button className={groceryView === 'flat' ? 'active' : ''} onClick={() => setGroceryView('flat')}>Weekly List</button>
        </div>
      </div>

      <div className="grocery-layout">
        <div>
          {groceryView === 'category'
            ? GROCERY.map((grp) => (
                <div className="gro-group" key={grp.name}>
                  <div className="gro-group-head">
                    <Icon name={grp.icon} />
                    <h3>{grp.name}</h3>
                    <span className="gg-count">{grp.items.length} items</span>
                  </div>
                  <div className="card" style={{ padding: '2px 0' }}>
                    {grp.items.map((it) => {
                      const key = `${grp.name}::${it.name}`;
                      return (
                        <GroItemRow
                          key={key}
                          group={grp.name}
                          it={it}
                          checked={!!groceryChecked[key]}
                          onToggle={() => toggleGroceryItem(key)}
                        />
                      );
                    })}
                  </div>
                </div>
              ))
            : (
              <div className="card" style={{ padding: '2px 0' }}>
                {groceryFlatItems().map((x) => {
                  const key = `${x.group}::${x.item.name}`;
                  return (
                    <GroItemRow
                      key={key}
                      group={x.group}
                      it={x.item}
                      checked={!!groceryChecked[key]}
                      onToggle={() => toggleGroceryItem(key)}
                    />
                  );
                })}
              </div>
            )}
        </div>

        <div className="card card-pad gro-summary">
          <span className="panel-title">Weekly Summary</span>
          <div className="gs-row"><span>Items to buy</span><span className="tabular">{remainingCount} of {allItems.length}</span></div>
          <div className="gs-row"><span>Subtotal</span><span className="tabular">{fmtRs(subtotal)}</span></div>
          <div className="gs-row"><span>Already in cart</span><span className="tabular">{fmtRs(checkedSum)}</span></div>
          <div className="gs-row total"><span>Still to pick up</span><span className="tabular">{fmtRs(toBuy)}</span></div>
          <div className="budget-note">
            <Icon name="i-shield" />
            <span>{fmtRs(underBy)} under your {fmtRs(weeklyBudget)} weekly budget.</span>
          </div>
          <button className="btn btn-dark btn-block" style={{ marginTop: 16 }} onClick={() => toast('Grocery list ready to share')}>
            <Icon name="i-download" /> Export &amp; Share
          </button>
        </div>
      </div>
    </>
  );
}
