import { CategoryLinks } from "../../listings/components/listing-ui";
import styles from "./home-categories.module.css";

export function HomeCategories() {
  return (
    <div className={styles.categories}>
      <div className="container">
        <CategoryLinks />
      </div>
    </div>
  );
}
