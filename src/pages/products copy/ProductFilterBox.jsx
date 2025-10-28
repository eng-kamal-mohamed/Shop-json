const ProductFilterBox = ({ filterItem, setFilterItem,}) => {

  // On Change Handler
  const onChangeHandler = (e) => {
    setFilterItem(e.target.id);
  };
  return (
    <div className="product-filter">
      <div className="form-group">
        <input onChange={onChangeHandler} value={filterItem} type="radio" name="filter" id="all" />
        <label htmlFor="all">كل المنتجات</label>
      </div>
      <div className="form-group">
        <input onChange={onChangeHandler} value={filterItem} type="radio" name="filter" id="laptop" />
        <label htmlFor="laptop">لابتوب</label>
      </div>
      <div className="form-group">
        <input onChange={onChangeHandler} value={filterItem} type="radio" name="filter" id="mobile" />
        <label htmlFor="mobile">هاتف</label>
      </div>
    </div>
  );
};

export default ProductFilterBox;
