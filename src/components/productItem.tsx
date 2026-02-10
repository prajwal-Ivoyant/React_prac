type ProductItemProps = {
    name: string;
    price: number;
};

function ProductItem({ name, price }: ProductItemProps) {
    return (
        <div>
            <h3>{name}</h3>
            <p>₹{price}</p>
        </div>
    );
}

export default ProductItem;
